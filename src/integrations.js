/** CSV columns map canonical field -> source header, for example
 * { campaign_id: 'Campaign ID', lead_id: 'Record ID', stage: 'Lifecycle Stage' }.
 * HubSpot records remain raw: lifecycle stage is not a Meta campaign identifier.
 * Consumers must explicitly configure campaign/UTM and qualification mappings.
 * Deals may have several contacts; do not count one deal once per contact.
 */
export function parseCSV(input) {
  if (typeof input !== 'string') throw new Error('CSV input must be text');
  const text = input.replace(/^\uFEFF/, '');
  const records = [];
  let row = [], field = '', quoted = false, closed = false;
  function finishField() { row.push(field); field = ''; closed = false; }
  function finishRow() {
    finishField();
    if (row.some(value => value !== '')) records.push(row);
    row = [];
  }
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; }
        else { quoted = false; closed = true; }
      } else field += c;
    } else if (c === ',') finishField();
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      finishRow();
    } else if (c === '"' && field === '' && !closed) quoted = true;
    else {
      if (closed || c === '"') throw new Error('Invalid quoting in CSV');
      field += c;
    }
  }
  if (quoted) throw new Error('Unterminated quoted CSV field');
  if (field !== '' || row.length || closed) finishRow();
  if (!records.length) return [];
  const headers = records.shift().map(h => h.trim());
  if (headers.some(h => !h)) throw new Error('CSV headers cannot be empty');
  if (new Set(headers).size !== headers.length) throw new Error('Duplicate CSV header');
  return records.map((values, i) => {
    if (values.length !== headers.length) throw new Error(`CSV row ${i + 2} has ${values.length} fields; expected ${headers.length}`);
    return Object.fromEntries(headers.map((h, j) => [h, values[j]]));
  });
}

export function mapRows(rows, mapping = {}) {
  if (!Array.isArray(rows) || !mapping || typeof mapping !== 'object' || Array.isArray(mapping)) throw new Error('Rows and column mapping are invalid');
  const entries = Object.entries(mapping);
  if (entries.some(([target, source]) => !target || typeof source !== 'string' || !source)) throw new Error('Mapping must contain canonical field to source header pairs');
  return rows.map((row, index) => {
    for (const [, source] of entries) {
      if (!Object.hasOwn(row, source)) throw new Error(`Missing mapped column "${source}" in row ${index + 1}`);
    }
    return { ...row, ...Object.fromEntries(entries.map(([target, source]) => [target, row[source]])) };
  });
}

/** Read-only HubSpot export. No response error bodies are emitted (they may
 * contain account data). Custom properties may be supplied for explicit
 * attribution mapping. Embedded deal contact associations may be incomplete
 * for very large association lists; this export does not assert full coverage.
 */
export async function fetchHubspot({ token, fetchImpl = globalThis.fetch,
  baseUrl = 'https://api.hubapi.com', sleep = ms => new Promise(r => setTimeout(r, ms)),
  maxRetries = 3, maxPages = 1000, timeoutMs = 20000,
  contactProperties = ['email', 'firstname', 'lastname', 'lifecyclestage', 'hs_lead_status', 'hs_analytics_source', 'hs_analytics_source_data_1', 'hs_analytics_source_data_2'],
  dealProperties = ['dealname', 'amount', 'dealstage', 'pipeline', 'closedate'],
} = {}) {
  if (typeof token !== 'string' || !token.trim()) throw new Error('HUBSPOT_PRIVATE_APP_TOKEN is required');
  const base = new URL(baseUrl);
  if (base.protocol !== 'https:' || base.username || base.password || base.search || base.hash || base.pathname !== '/') throw new Error('HubSpot base URL must be a plain HTTPS origin');
  if (base.origin !== 'https://api.hubapi.com' && fetchImpl === globalThis.fetch) throw new Error('Live HubSpot requests must use api.hubapi.com');
  if (!Number.isInteger(maxRetries) || maxRetries < 0 || maxRetries > 5 || !Number.isInteger(maxPages) || maxPages < 1 || maxPages > 10000) throw new Error('Invalid HubSpot request limits');
  async function readPage(url) {
    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      let response;
      try {
        response = await fetchImpl(url, { method: 'GET', redirect: 'error', headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' }, signal: AbortSignal.timeout(timeoutMs) });
      } catch {
        if (attempt === maxRetries) throw new Error('HubSpot connection failed or timed out');
        await sleep(Math.min(1000 * 2 ** attempt, 30000));
        continue;
      }
      if (response.ok) {
        let body;
        try { body = await response.json(); } catch { throw new Error('HubSpot returned invalid JSON'); }
        if (!Array.isArray(body.results)) throw new Error('HubSpot returned an unexpected response');
        return body;
      }
      if ((response.status === 429 || response.status >= 500) && attempt < maxRetries) {
        const retryAfter = response.headers?.get('retry-after');
        const seconds = Number(retryAfter);
        const delay = retryAfter && Number.isFinite(seconds) ? seconds * 1000 : 1000 * 2 ** attempt;
        await sleep(Math.max(0, Math.min(delay, 30000)));
        continue;
      }
      throw new Error(`HubSpot request failed (HTTP ${response.status}); check permissions, credentials, or service availability`);
    }
  }
  async function readObjects(kind, properties) {
    const records = new Map();
    const cursors = new Set();
    let after;
    for (let page = 0; page < maxPages; page++) {
      const url = new URL(`/crm/v3/objects/${kind}`, base);
      url.searchParams.set('limit', '100');
      url.searchParams.set('archived', 'false');
      url.searchParams.set('properties', properties.join(','));
      if (kind === 'deals') url.searchParams.set('associations', 'contacts');
      if (after !== undefined) url.searchParams.set('after', after);
      const data = await readPage(url);
      for (const item of data.results) {
        if (!item || item.id === undefined || !item.properties) throw new Error('HubSpot returned an invalid record');
        records.set(String(item.id), item);
      }
      const next = data.paging?.next?.after;
      if (next === undefined || next === null) return [...records.values()];
      after = String(next);
      if (cursors.has(after)) throw new Error('HubSpot repeated a pagination cursor');
      cursors.add(after);
    }
    throw new Error('HubSpot page limit reached; export is incomplete');
  }
  const contacts = await readObjects('contacts', contactProperties);
  const deals = await readObjects('deals', dealProperties);
  return { contacts, deals, fetchedAt: new Date().toISOString(), associationCoverage: 'Embedded deal associations only; verify completeness before attribution' };
}
