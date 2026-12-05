// © Copyleft Stéphane Tsacas - yichnal.fr - 2026 - v1.9.2
export default {
  async fetch(request) {
    if (request.method !== "GET") {
      return new Response("Method Not Allowed", { status: 405, headers: { Allow: "GET" } });
    }
    return new Response(PAGE, {
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "no-store",
        "x-content-type-options": "nosniff",
        "referrer-policy": "no-referrer"
      }
    });
  }
};

const PAGE = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Technitium zone file sorter</title>
<style>
  :root { color-scheme: light; font-family: system-ui, -apple-system, Segoe UI, sans-serif; }
  * { box-sizing: border-box; }
  body { margin: 0; padding: 28px 16px; background: #f3f5f8; color: #17202b; }
  main { max-width: 1050px; margin: 0 auto; }
  h1 { margin: 0 0 8px; font-size: clamp(1.35rem, 3vw, 1.8rem); }
  .intro { margin: 0 0 20px; color: #3e4a59; }
  .label { display: block; font-weight: 750; margin: 0 0 9px; }
  .label a { color: inherit; text-decoration: underline; text-underline-offset: 2px; }
  .label a:focus-visible { outline: 3px solid #f0b429; outline-offset: 2px; }
  .actions { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin: 0 0 12px; }
  button { min-height: 38px; min-width: 112px; padding: 7px 14px; border: 1.5px solid rgba(255,255,255,.35); border-radius: 7px; color: #fff; font-size: .875rem; font-weight: 700; letter-spacing: .03em; cursor: pointer; box-shadow: 0 1px 3px rgba(15,23,42,.12); transition: filter .14s ease, border-color .14s ease, box-shadow .14s ease; }
  #by-name { background: linear-gradient(180deg, #21965d 0%, #187447 100%); }
  #by-ip { background: linear-gradient(180deg, #cc5500 0%, #a84300 100%); }
  #save { background: linear-gradient(180deg, #8b56c9 0%, #7041a6 100%); }
  #upload { background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%); color: #17202b; border-color: #94a3b8; }
  .reverse-capsule { display: inline-flex; align-items: center; min-height: 38px; padding: 2px; border: 1.5px solid #93c5fd; border-radius: 8px; background: #eff6ff; box-shadow: 0 1px 3px rgba(15,23,42,.08); }
  #reverse-zone { min-height: 34px; min-width: auto; padding: 6px 13px; border: none; border-radius: 6px; background: linear-gradient(180deg, #3b82f6 0%, #2563eb 100%); color: #fff; font-size: .875rem; font-weight: 700; box-shadow: none; }
  .prefix-tag { padding: 0 7px 0 9px; font-size: .75rem; font-weight: 800; letter-spacing: .04em; color: #1e3a8a; user-select: none; }
  #reverse-prefix { width: 58px; height: 32px; padding: 4px 6px; border: 1px solid #93c5fd; border-radius: 5px; background: #fff; color: #0f172a; font: 700 .85rem/1.2 ui-monospace, SFMono-Regular, Consolas, monospace; text-align: center; }
  #file-input { display: none; }
  .drop-hint { margin: 8px 0 0; color: #3e4a59; font-size: .9rem; }
  .drop-hint a { color: #174a78; font-weight: 650; text-decoration: underline; text-underline-offset: 2px; }
  .drop-hint a:focus-visible { outline: 3px solid #f0b429; outline-offset: 2px; }
  textarea.drag-over { outline: 4px solid #087e78; outline-offset: 2px; border-color: #087e78; }
  button:hover { filter: brightness(1.1); border-color: rgba(15,23,42,.35); box-shadow: 0 2px 6px rgba(15,23,42,.16); }
  #reverse-zone:hover { filter: brightness(1.08); box-shadow: none; }
  button:focus-visible, #reverse-prefix:focus-visible, textarea:focus-visible { outline: 3px solid #f0b429; outline-offset: 2px; }
  textarea { display: block; width: 100%; min-height: 58vh; resize: vertical; padding: 16px; border: 2px solid #687586; border-radius: 8px; background: #fff; color: #111827; font: 14px/1.55 ui-monospace, SFMono-Regular, Consolas, monospace; tab-size: 8; }
  .help { margin: 10px 0 0; color: #3e4a59; font-size: .92rem; }
  #status { min-height: 1.5em; margin-top: 10px; font-weight: 650; }
  .footer { margin-top: 24px; padding-top: 14px; border-top: 1px solid #c5ccd5; color: #3e4a59; font-size: .9rem; }
  .footer a { color: #174a78; font-weight: 700; }
  .footer a:focus-visible { outline: 3px solid #f0b429; outline-offset: 3px; }
  @media (max-width: 480px) { button { flex: 1 1 100%; } .reverse-capsule { width: 100%; justify-content: space-between; } #reverse-zone { flex: 1 1 auto; } textarea { min-height: 62vh; } }
</style>
</head>
<body>
<main>
  <h1>Technitium zone file sorter</h1>
  <p class="intro">Paste, drag &amp; drop or upload a Technitium zone file, then choose how to sort its host records.</p>
  <label class="label" for="zone">Paste, drag &amp; drop or upload a <a href="https://technitium.com/dns/" target="_blank" rel="noopener noreferrer">Technitium</a> zone file</label>
  <div class="actions" role="group" aria-label="Sort and file actions">
    <button id="by-name" type="button" aria-pressed="true">BY NAME</button>
    <button id="by-ip" type="button" aria-pressed="false">BY IP</button>
    <button id="save" type="button">SAVE</button>
    <button id="upload" type="button">UPLOAD</button>
    <span class="reverse-capsule">
      <button id="reverse-zone" type="button">REVERSE ZONE</button>
      <label class="prefix-tag" for="reverse-prefix">PREFIX</label>
      <input id="reverse-prefix" type="text" value="/24" inputmode="text" aria-label="PREFIX">
    </span>
    <input id="file-input" type="file" accept=".zone,.txt,text/plain">
  </div>
  <textarea id="zone" spellcheck="false" autocapitalize="off" autocomplete="off" aria-describedby="help status">$ORIGIN example.com.
@                     900       IN  SOA           dns-server hostadmin 2026113001 900 300 604800 900
@                     14400     IN  NS            ns1
@                     14400     IN  NS            ns2
foo                   3600      IN  A             192.168.0.1
alias-foo             3600      IN  CNAME         foo
alias-foo-2           3600      IN  CNAME         alias-foo
bar                   3600      IN  A             192.168.0.2
alias-bar             3600      IN  CNAME         bar</textarea>
  <p class="drop-hint">You can also drag and drop a .zone file directly onto the text area, or <a id="try-demo" href="#demo">try demo data</a>.</p>
  <p class="help" id="help">Choosing either sort button sorts the contents immediately. The sort runs locally in your browser; the zone file is not sent to any server. Use SAVE to download the current contents as a .zone file named after the zone in $ORIGIN. REVERSE ZONE generates a reverse DNS zone from IPv4 A records using PREFIX.</p>
  <div id="status" role="status" aria-live="polite"></div>
  <footer class="footer">© Copyleft Stéphane Tsacas - <a href="https://www.yichnal.fr" target="_blank" rel="noopener noreferrer">yichnal.fr</a> - <a href="https://github.com/yichnal/technitium-zone-sorter" target="_blank" rel="noopener noreferrer">GitHub</a> - 2026 - v1.9.2</footer>
</main>
<script>
(() => {
  const DEMO_ZONE = [
    '$ORIGIN example.com.',
    '@                     900       IN  SOA           dns-server hostadmin 2026120501 900 300 604800 900',
    '@                     14400     IN  NS            ns1',
    '@                     14400     IN  NS            ns2',
    'host-01               3600      IN  A             192.168.0.1',
    'web-01                3600      IN  CNAME         host-01',
    'www                   3600      IN  CNAME         web-01',
    'host-02               3600      IN  A             192.168.0.2',
    'host-03               3600      IN  A             192.168.0.3',
    'db-01                 3600      IN  A             192.168.0.4',
    'cache-01              3600      IN  A             192.168.0.5',
    'mail-01               3600      IN  A             192.168.0.6',
    'vpn-01                3600      IN  A             192.168.0.7',
    'gw-14                 3600      IN  A             192.168.0.14',
    'router                3600      IN  CNAME         gw-14',
    'fw-15                 3600      IN  A             192.168.0.15'
  ].join('\\n');

  const textarea = document.getElementById('zone');
  const nameButton = document.getElementById('by-name');
  const ipButton = document.getElementById('by-ip');
  const saveButton = document.getElementById('save');
  const uploadButton = document.getElementById('upload');
  const fileInput = document.getElementById('file-input');
  const prefixInput = document.getElementById('reverse-prefix');
  const reverseZoneButton = document.getElementById('reverse-zone');
  const tryDemoLink = document.getElementById('try-demo');
  const status = document.getElementById('status');
  let exampleCleared = false;
  let savedForwardZone = null;
  let inReverseView = false;

  function clearSavedForward() {
    savedForwardZone = null;
    inReverseView = false;
  }

  function canonicalName(name, origin) {
    name = name.toLowerCase();
    if (name === '@') return origin;
    if (name.endsWith('.')) return name.slice(0, -1);
    return origin ? name + '.' + origin : name;
  }

  function parseRecord(line, origin) {
    const withoutComment = line.split(';', 1)[0].trim();
    if (!withoutComment) return null;
    const fields = withoutComment.split(/\\s+/);
    if (fields.length < 3) return null;
    const owner = canonicalName(fields[0], origin);
    let typeIndex = -1;
    for (let i = 1; i < Math.min(fields.length, 5); i++) {
      if (['A', 'AAAA', 'CNAME', 'PTR'].includes(fields[i].toUpperCase())) {
        typeIndex = i;
        break;
      }
    }
    if (typeIndex < 0 || !fields[typeIndex + 1]) return null;
    const type = fields[typeIndex].toUpperCase();
    const data = fields[typeIndex + 1];
    if (type === 'CNAME') {
      return { type, owner, target: canonicalName(data, origin), line };
    }
    if (type === 'PTR') {
      return { type, owner, target: canonicalName(data, origin), line };
    }
    if (type === 'A' && !ipv4ToBigInt(data)) return null;
    if (type === 'AAAA' && ipv6ToBigInt(data) === null) return null;
    return { type, owner, address: data, line };
  }

  function ipv4ToBigInt(value) {
    const parts = value.split('.');
    if (parts.length !== 4) return null;
    let result = 0n;
    for (const part of parts) {
      if (!/^(0|[1-9]\\d{0,2})$/.test(part)) return null;
      const n = Number(part);
      if (n > 255) return null;
      result = (result << 8n) | BigInt(n);
    }
    return result;
  }

  function ipv6ToBigInt(value) {
    let input = value.toLowerCase();
    if (!input.includes(':')) return null;
    if (input.includes('.')) {
      const lastColon = input.lastIndexOf(':');
      const v4 = ipv4ToBigInt(input.slice(lastColon + 1));
      if (v4 === null) return null;
      const hi = Number((v4 >> 16n) & 0xffffn).toString(16);
      const lo = Number(v4 & 0xffffn).toString(16);
      input = input.slice(0, lastColon + 1) + hi + ':' + lo;
    }
    if ((input.match(/::/g) || []).length > 1) return null;
    const hasCompression = input.includes('::');
    let groups;
    if (hasCompression) {
      const halves = input.split('::');
      const left = halves[0] ? halves[0].split(':') : [];
      const right = halves[1] ? halves[1].split(':') : [];
      const missing = 8 - left.length - right.length;
      if (missing < 1) return null;
      groups = [...left, ...Array(missing).fill('0'), ...right];
    } else {
      groups = input.split(':');
      if (groups.length !== 8) return null;
    }
    if (groups.length !== 8 || groups.some(g => !/^[0-9a-f]{1,4}$/.test(g))) return null;
    return groups.reduce((acc, group) => (acc << 16n) | BigInt(parseInt(group, 16)), 0n);
  }

  function compareText(a, b) {
    return a.localeCompare(b, undefined, { sensitivity: 'base', numeric: true });
  }

  function compareAddressRecords(a, b) {
    const familyA = a.type === 'A' ? 4 : 6;
    const familyB = b.type === 'A' ? 4 : 6;
    if (familyA !== familyB) return familyA - familyB;
    const ipA = familyA === 4 ? ipv4ToBigInt(a.address) : ipv6ToBigInt(a.address);
    const ipB = familyB === 4 ? ipv4ToBigInt(b.address) : ipv6ToBigInt(b.address);
    return ipA < ipB ? -1 : ipA > ipB ? 1 : compareText(a.line, b.line);
  }

  function extractPtrIpKey(owner, origin) {
    const full = canonicalName(owner, origin);
    const match = full.match(/^(\\d+(?:\\.\\d+){0,3})\\.in-addr\\.arpa$/);
    if (!match) return null;
    const labels = match[1].split('.').map(Number);
    const octets = [...labels].reverse();
    while (octets.length < 4) octets.push(0);
    return octetsToUint32(octets);
  }

  function sortReverseZone(lines, header, ptrRecords, cnameRecords, origin, mode) {
    const sortedPtr = [...ptrRecords].sort((a, b) => {
      if (mode === 'name') {
        const byFqdn = compareText(a.target, b.target);
        return byFqdn || compareText(a.owner, b.owner) || compareText(a.line, b.line);
      }
      const ipA = extractPtrIpKey(a.owner, origin);
      const ipB = extractPtrIpKey(b.owner, origin);
      if (ipA !== null && ipB !== null && ipA !== ipB) return ipA - ipB;
      return compareText(a.owner, b.owner) || compareText(a.target, b.target) || compareText(a.line, b.line);
    });
    const sortedCname = [...cnameRecords].sort((a, b) => compareText(a.owner, b.owner) || compareText(a.line, b.line));
    return [...header, ...sortedPtr.map(r => r.line), ...sortedCname.map(r => r.line)].join('\\n');
  }

  function sortZone(input, mode) {
    const lines = input.replace(/\\r\\n?/g, '\\n').split('\\n');
    const header = [];
    const addressRecords = [];
    const cnameRecords = [];
    const ptrRecords = [];
    let origin = '';

    for (const line of lines) {
      const directive = line.match(/^\\s*\\$ORIGIN\\s+(\\S+)/i);
      if (directive) {
        const value = directive[1].toLowerCase();
        origin = value.endsWith('.') ? value.slice(0, -1) : value;
        header.push(line);
        continue;
      }
      const record = parseRecord(line, origin);
      if (!record) {
        header.push(line);
      } else if (record.type === 'PTR') {
        ptrRecords.push(record);
      } else if (record.type === 'CNAME') {
        cnameRecords.push(record);
      } else {
        addressRecords.push(record);
      }
    }

    if (ptrRecords.length && !addressRecords.length) {
      return sortReverseZone(lines, header, ptrRecords, cnameRecords, origin, mode);
    }

    const byOwner = new Map();
    for (const record of addressRecords) {
      if (!byOwner.has(record.owner)) byOwner.set(record.owner, []);
      byOwner.get(record.owner).push(record);
    }
    for (const records of byOwner.values()) records.sort(compareAddressRecords);

    const cnameByOwner = new Map();
    for (const record of cnameRecords) {
      if (!cnameByOwner.has(record.owner)) cnameByOwner.set(record.owner, []);
      cnameByOwner.get(record.owner).push(record);
    }

    function resolveToAddress(name, visiting = new Set()) {
      if (byOwner.has(name)) return { root: name, depth: 0 };
      if (visiting.has(name)) return null;
      const aliases = cnameByOwner.get(name);
      if (!aliases || !aliases.length) return null;
      const nextVisiting = new Set(visiting);
      nextVisiting.add(name);
      const resolved = resolveToAddress(aliases[0].target, nextVisiting);
      return resolved ? { root: resolved.root, depth: resolved.depth + 1 } : null;
    }

    const aliasesByRoot = new Map();
    const unresolved = [];
    for (const record of cnameRecords) {
      const resolved = resolveToAddress(record.target, new Set([record.owner]));
      if (!resolved) {
        unresolved.push(record);
        continue;
      }
      const depth = resolved.depth + 1;
      if (!aliasesByRoot.has(resolved.root)) aliasesByRoot.set(resolved.root, []);
      aliasesByRoot.get(resolved.root).push({ record, depth });
    }

    const roots = [...byOwner.keys()];
    if (mode === 'name') {
      roots.sort(compareText);
    } else {
      roots.sort((a, b) => {
        const firstA = byOwner.get(a)[0];
        const firstB = byOwner.get(b)[0];
        const result = compareAddressRecords(firstA, firstB);
        return result || compareText(a, b);
      });
    }

    if (mode === 'name') {
      const allRecords = [
        ...addressRecords,
        ...cnameRecords,
        ...ptrRecords
      ].sort((a, b) => compareText(a.owner, b.owner) || compareText(a.line, b.line));
      return [...header, ...allRecords.map(record => record.line)].join('\\n');
    }

    const sortedHosts = [];
    for (const root of roots) {
      sortedHosts.push(...byOwner.get(root).map(record => record.line));
      const aliases = aliasesByRoot.get(root) || [];
      aliases.sort((a, b) => a.depth - b.depth || compareText(a.record.owner, b.record.owner));
      sortedHosts.push(...aliases.map(item => item.record.line));
    }

    unresolved.sort((a, b) => compareText(a.owner, b.owner));
    sortedHosts.push(...unresolved.map(record => record.line));
    return [...header, ...sortedHosts].join('\\n');
  }

  function parsePrefixVal(raw) {
    if (typeof raw !== 'string') return null;
    const m = raw.trim().match(/^\\/?(\\d{1,2})$/);
    if (!m) return null;
    const n = Number(m[1]);
    if (!Number.isInteger(n) || n < 1 || n > 32) return null;
    return n;
  }

  function parseIpv4Parts(str) {
    const parts = str.trim().split('.');
    if (parts.length !== 4) return null;
    const nums = [];
    for (const p of parts) {
      if (!/^(0|[1-9]\\d{0,2})$/.test(p)) return null;
      const v = Number(p);
      if (!Number.isInteger(v) || v < 0 || v > 255) return null;
      nums.push(v);
    }
    return nums;
  }

  function inferPrefixFromText(text) {
    const lines = text.replace(/\\r\\n?/g, '\\n').split('\\n');
    const aOctets = [];
    for (const line of lines) {
      const clean = line.split(';', 1)[0].trim();
      if (!clean || clean.startsWith('$')) continue;
      const tokens = clean.split(/\\s+/);
      for (let i = 1; i < Math.min(tokens.length - 1, 6); i++) {
        if (tokens[i].toUpperCase() === 'A') {
          const octs = parseIpv4Parts(tokens[i + 1]);
          if (octs) aOctets.push(octs);
          break;
        }
      }
    }
    if (!aOctets.length) return '/24';
    if (aOctets.every(o => o[0] === 10)) return '/8';
    if (aOctets.every(o => o[0] === 172 && o[1] >= 16 && o[1] <= 31)) return '/16';
    if (aOctets.every(o => o[0] === 192 && o[1] === 168)) return '/24';
    return '/24';
  }

  function syncSuggestedPrefix() {
    prefixInput.value = inferPrefixFromText(textarea.value);
  }

  function octetsToUint32(octs) {
    return (((octs[0] * 16777216) + (octs[1] << 16) + (octs[2] << 8) + octs[3]) >>> 0);
  }

  function uint32ToOctets(val) {
    const u = val >>> 0;
    return [(u >>> 24) & 255, (u >>> 16) & 255, (u >>> 8) & 255, u & 255];
  }

  function parseForwardForReverse(inputText) {
    const lines = inputText.replace(/\\r\\n?/g, '\\n').split('\\n');
    let origin = '';
    let defaultTtl = 3600;
    let lastOwner = '@';
    let soa = null;
    const nsList = [];
    const aList = [];

    for (const rawLine of lines) {
      const noComment = rawLine.split(';', 1)[0];
      const trimmed = noComment.trim();
      if (!trimmed) continue;

      const origMatch = trimmed.match(/^\\$ORIGIN\\s+(\\S+)/i);
      if (origMatch) {
        const val = origMatch[1].trim();
        origin = val.endsWith('.') ? val : val + '.';
        lastOwner = '@';
        continue;
      }

      const ttlMatch = trimmed.match(/^\\$TTL\\s+(\\d+)/i);
      if (ttlMatch) {
        defaultTtl = Number(ttlMatch[1]);
        continue;
      }

      if (trimmed.startsWith('$')) continue;

      const startsWs = /^[ \\t]/.test(noComment);
      const tokens = trimmed.split(/\\s+/);
      const owner = startsWs ? lastOwner : tokens[0];
      if (!startsWs) lastOwner = owner;
      const rest = startsWs ? tokens : tokens.slice(1);
      if (rest.length < 2) continue;

      let idx = 0;
      let ttl = defaultTtl;
      if (/^\\d+$/.test(rest[idx])) {
        ttl = Number(rest[idx]);
        idx++;
      }
      if (idx < rest.length && /^IN$/i.test(rest[idx])) {
        idx++;
      }
      if (idx >= rest.length) continue;

      const rtype = rest[idx].toUpperCase();
      const rdata = rest.slice(idx + 1);
      if (!rdata.length) continue;

      if (rtype === 'SOA' && !soa) {
        soa = { ttl, rdata };
      } else if (rtype === 'NS') {
        nsList.push({ ttl, rdata });
      } else if (rtype === 'A') {
        const octs = parseIpv4Parts(rdata[0]);
        if (!octs) {
          return { error: 'Invalid IPv4 address in A record for ' + owner + '. Original content kept.' };
        }
        let fqdn;
        if (owner === '@') fqdn = origin || '@.';
        else if (owner.endsWith('.')) fqdn = owner;
        else fqdn = origin ? owner + '.' + origin : owner + '.';

        aList.push({
          fqdn,
          ttl,
          octets: octs,
          ipUint32: octetsToUint32(octs)
        });
      }
    }

    return { origin, defaultTtl, soa, nsList, aList };
  }

  function makeReverseSpec(netUint32, prefixLen) {
    const netOcts = uint32ToOctets(netUint32);
    if (prefixLen % 8 === 0) {
      const count = prefixLen / 8;
      return {
        rfc2317: false,
        prefixLen,
        reverseOrigin: netOcts.slice(0, count).reverse().join('.') + '.in-addr.arpa.'
      };
    }

    const blockSize = 2 ** (32 - prefixLen);
    const startOcts = uint32ToOctets(netUint32 >>> 0);
    const endOcts = uint32ToOctets(((netUint32 + blockSize - 1) >>> 0));
    const parentCount = Math.floor(prefixLen / 8);
    const parentZone = parentCount > 0
      ? netOcts.slice(0, parentCount).reverse().join('.') + '.in-addr.arpa.'
      : 'in-addr.arpa.';

    const childLabel = prefixLen >= 24
      ? (startOcts[3] === endOcts[3] ? String(startOcts[3]) : startOcts[3] + '-' + endOcts[3])
      : startOcts.join('-') + '_' + endOcts.join('-');

    return {
      rfc2317: true,
      prefixLen,
      childLabel,
      parentZone,
      reverseOrigin: parentCount > 0 ? childLabel + '.' + parentZone : childLabel + '.in-addr.arpa.'
    };
  }

  function ptrOwner(ipUint32, spec) {
    const octs = uint32ToOctets(ipUint32);
    if (!spec.rfc2317) {
      const hostParts = octs.slice(spec.prefixLen / 8).reverse();
      return hostParts.length ? hostParts.join('.') : '@';
    }
    if (spec.prefixLen >= 24) {
      return octs[3] + '.' + spec.reverseOrigin;
    }
    return [...octs].reverse().join('.') + '.in-addr.arpa.';
  }

  function runReverseZone() {
    if (inReverseView && savedForwardZone !== null) {
      textarea.value = savedForwardZone;
      inReverseView = false;
      savedForwardZone = null;
      syncSuggestedPrefix();
      status.textContent = 'Restored original forward zone.';
      return;
    }

    const rawText = textarea.value;
    if (!rawText || !rawText.trim()) {
      status.textContent = 'Zone is empty. Original content kept.';
      return;
    }

    const prefixLen = parsePrefixVal(prefixInput.value);
    if (prefixLen === null) {
      status.textContent = 'Invalid prefix: enter a value from /1 to /32. Original content kept.';
      return;
    }

    const parsed = parseForwardForReverse(rawText);
    if (parsed.error) {
      status.textContent = parsed.error;
      return;
    }

    if (!parsed.aList.length) {
      status.textContent = 'No IPv4 A records found for PTR generation. Original content kept.';
      return;
    }

    const mask32 = (0xffffffff << (32 - prefixLen)) >>> 0;
    const expectedNet = (parsed.aList[0].ipUint32 & mask32) >>> 0;
    for (const item of parsed.aList) {
      const itemNet = (item.ipUint32 & mask32) >>> 0;
      if (itemNet !== expectedNet) {
        status.textContent = 'IPv4 A records span multiple networks for /' + prefixLen + '. Original content kept.';
        return;
      }
    }

    if (!parsed.nsList.length) {
      status.textContent = 'No NS records found in forward zone. Original content kept.';
      return;
    }

    const spec = makeReverseSpec(expectedNet, prefixLen);
    const sorted = [...parsed.aList].sort((a, b) => a.ipUint32 - b.ipUint32 || compareText(a.fqdn, b.fqdn));

    const out = ['$ORIGIN ' + spec.reverseOrigin];
    const primaryNsRaw = parsed.nsList[0].rdata[0] || ('ns1.' + spec.reverseOrigin);
    const primaryNs = primaryNsRaw.endsWith('.') ? primaryNsRaw : primaryNsRaw + '.';
    const hostmaster = 'hostmaster.' + spec.reverseOrigin;

    if (parsed.soa && parsed.soa.rdata.length >= 2) {
      const mname = parsed.soa.rdata[0].endsWith('.') ? parsed.soa.rdata[0] : parsed.soa.rdata[0] + '.';
      const rname = parsed.soa.rdata[1].endsWith('.') ? parsed.soa.rdata[1] : parsed.soa.rdata[1] + '.';
      const restSoa = parsed.soa.rdata.length > 2 ? parsed.soa.rdata.slice(2).join(' ') : '2026120501 3600 600 86400 300';
      const soaTtl = parsed.soa.ttl || parsed.defaultTtl || 3600;
      out.push('@                     ' + soaTtl + '       IN  SOA           ' + mname + ' ' + rname + ' ' + restSoa);
    } else {
      const soaTtl = parsed.defaultTtl || 3600;
      out.push('@                     ' + soaTtl + '       IN  SOA           ' + primaryNs + ' ' + hostmaster + ' 2026120501 3600 600 86400 300');
    }

    for (const ns of parsed.nsList) {
      const nsTarget = ns.rdata.join(' ').endsWith('.') ? ns.rdata.join(' ') : ns.rdata.join(' ') + '.';
      const nsTtl = ns.ttl || parsed.defaultTtl || 3600;
      out.push('@                     ' + nsTtl + '     IN  NS            ' + nsTarget);
    }

    const cnames = [];
    for (const item of sorted) {
      const owner = ptrOwner(item.ipUint32, spec);
      const target = item.fqdn.endsWith('.') ? item.fqdn : item.fqdn + '.';
      out.push(owner.padEnd(22, ' ') + item.ttl + '      IN  PTR           ' + target);
      if (spec.rfc2317 && prefixLen >= 24) {
        const lastOct = item.octets[3];
        cnames.push(String(lastOct).padEnd(22, ' ') + item.ttl + '      IN  CNAME         ' + lastOct + '.' + spec.reverseOrigin);
      }
    }

    savedForwardZone = rawText;
    inReverseView = true;
    textarea.value = out.join('\\n');
    exampleCleared = true;

    if (spec.rfc2317) {
      const nsDel = parsed.nsList.map(ns => {
        const nsTarget = ns.rdata.join(' ').endsWith('.') ? ns.rdata.join(' ') : ns.rdata.join(' ') + '.';
        const nsTtl = ns.ttl || parsed.defaultTtl || 3600;
        return spec.childLabel.padEnd(22, ' ') + nsTtl + '     IN  NS            ' + nsTarget;
      });
      let msg = 'Generated RFC 2317 zone ' + spec.reverseOrigin + '. Parent zone ' + spec.parentZone + ' delegation required:\\n' + nsDel.join('\\n');
      if (cnames.length) msg += '\\nCNAME records for ' + spec.parentZone + ':\\n' + cnames.join('\\n');
      status.textContent = msg;
    } else {
      status.textContent = 'Generated reverse zone ' + spec.reverseOrigin + ' (' + sorted.length + ' PTR record(s)). Click REVERSE ZONE again to return to forward zone.';
    }
  }

  async function loadFile(file) {
    if (!file) return;
    try {
      const contents = await file.text();
      clearSavedForward();
      textarea.value = contents;
      exampleCleared = true;
      syncSuggestedPrefix();
      status.textContent = 'Loaded ' + file.name + '.';
    } catch (error) {
      status.textContent = 'Cannot read this file.';
    }
  }

  function loadDemoZone(event) {
    if (event) event.preventDefault();
    clearSavedForward();
    textarea.value = DEMO_ZONE;
    exampleCleared = true;
    syncSuggestedPrefix();
    status.textContent = 'Loaded demo zone data.';
  }

  function run(mode) {
    const original = textarea.value;
    textarea.value = sortZone(original, mode);
    nameButton.setAttribute('aria-pressed', String(mode === 'name'));
    ipButton.setAttribute('aria-pressed', String(mode === 'ip'));
    status.textContent = mode === 'name' ? 'Sorted by host name.' : 'Sorted by IP address (IPv4 first, then IPv6).';
  }

  function saveZone() {
    const match = textarea.value.match(/^\\s*\\$ORIGIN\\s+(\\S+)/im);
    if (!match) {
      status.textContent = 'Cannot save: no $ORIGIN directive was found.';
      return;
    }

    const origin = match[1].replace(/\\.$/, '');
    if (!origin || !/^[a-z0-9._-]+$/i.test(origin)) {
      status.textContent = 'Cannot save: the $ORIGIN value cannot be used as a filename.';
      return;
    }

    const blob = new Blob([textarea.value], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = origin + '.zone';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    status.textContent = 'Downloaded ' + origin + '.zone';
  }

  textarea.addEventListener('focus', () => {
    if (!exampleCleared) {
      textarea.value = '';
      exampleCleared = true;
      status.textContent = '';
    }
  });

  textarea.addEventListener('input', () => {
    if (inReverseView) {
      clearSavedForward();
    }
  });

  if (tryDemoLink) {
    tryDemoLink.addEventListener('click', loadDemoZone);
  }
  textarea.addEventListener('change', syncSuggestedPrefix);
  reverseZoneButton.addEventListener('click', runReverseZone);
  nameButton.addEventListener('click', () => run('name'));
  ipButton.addEventListener('click', () => run('ip'));
  saveButton.addEventListener('click', saveZone);
  uploadButton.addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', () => {
    if (fileInput.files && fileInput.files.length) loadFile(fileInput.files[0]);
    fileInput.value = '';
  });

  textarea.addEventListener('dragover', event => {
    event.preventDefault();
    textarea.classList.add('drag-over');
  });
  textarea.addEventListener('dragleave', () => textarea.classList.remove('drag-over'));
  textarea.addEventListener('drop', event => {
    event.preventDefault();
    textarea.classList.remove('drag-over');
    const file = event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0];
    if (file) loadFile(file);
  });
})();
</script>
</body>
</html>`;
