// © Copyleft Stéphane Tsacas - yichnal.fr - 2026 - v1.11.0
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
<title>Technitium zone file sorter (ipv4/ipv6 edition)</title>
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
  .actions { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin: 0 0 10px; }
  button { min-height: 38px; min-width: 104px; padding: 7px 14px; border: 1.5px solid rgba(255,255,255,.35); border-radius: 7px; color: #fff; font-size: .875rem; font-weight: 700; letter-spacing: .03em; cursor: pointer; box-shadow: 0 1px 3px rgba(15,23,42,.12); transition: filter .14s ease, border-color .14s ease, box-shadow .14s ease; }
  #by-name { background: linear-gradient(180deg, #21965d 0%, #187447 100%); }
  #by-ip { background: linear-gradient(180deg, #cc5500 0%, #a84300 100%); }
  #copy { background: linear-gradient(180deg, #0f766e 0%, #115e59 100%); }
  #save { background: linear-gradient(180deg, #8b56c9 0%, #7041a6 100%); }
  #upload { background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%); color: #17202b; border-color: #94a3b8; }
  .reverse-capsule { display: inline-flex; align-items: center; min-height: 38px; padding: 2px; border: 1.5px solid #93c5fd; border-radius: 8px; background: #eff6ff; box-shadow: 0 1px 3px rgba(15,23,42,.08); }
  #reverse-zone { min-height: 34px; min-width: auto; padding: 6px 13px; border: none; border-radius: 6px; background: linear-gradient(180deg, #3b82f6 0%, #2563eb 100%); color: #fff; font-size: .875rem; font-weight: 700; box-shadow: none; }
  .prefix-tag { padding: 0 7px 0 9px; font-size: .75rem; font-weight: 800; letter-spacing: .04em; color: #1e3a8a; user-select: none; }
  #reverse-prefix { width: 64px; height: 32px; padding: 4px 6px; border: 1px solid #93c5fd; border-radius: 5px; background: #fff; color: #0f172a; font: 700 .85rem/1.2 ui-monospace, SFMono-Regular, Consolas, monospace; text-align: center; }
  #reverse-family { height: 32px; margin-left: 6px; padding: 2px 6px; border: 1px solid #93c5fd; border-radius: 5px; background: #fff; color: #0f172a; font: 700 .8rem/1.2 system-ui, -apple-system, Segoe UI, sans-serif; cursor: pointer; }
  #reverse-family:disabled { opacity: .68; background: #e2e8f0; color: #334155; cursor: not-allowed; }
  #file-input { display: none; }
  #status { min-height: 3.1em; max-height: 8.5em; overflow-y: auto; margin: 0 0 12px; padding: 8px 12px; border-radius: 7px; background: #e9eef5; color: #17202b; font-weight: 650; line-height: 1.4; white-space: pre-line; }
  #status:empty { display: none; }
  .drop-hint { margin: 8px 0 0; color: #3e4a59; font-size: .9rem; }
  .drop-hint a { color: #174a78; font-weight: 650; text-decoration: underline; text-underline-offset: 2px; }
  .drop-hint a:focus-visible { outline: 3px solid #f0b429; outline-offset: 2px; }
  textarea.drag-over { outline: 4px solid #087e78; outline-offset: 2px; border-color: #087e78; }
  button:hover { filter: brightness(1.1); border-color: rgba(15,23,42,.35); box-shadow: 0 2px 6px rgba(15,23,42,.16); }
  #reverse-zone:hover { filter: brightness(1.08); box-shadow: none; }
  button:focus-visible, #reverse-prefix:focus-visible, #reverse-family:focus-visible, textarea:focus-visible { outline: 3px solid #f0b429; outline-offset: 2px; }
  textarea { display: block; width: 100%; min-height: 58vh; resize: vertical; padding: 16px; border: 2px solid #687586; border-radius: 8px; background: #fff; color: #111827; font: 14px/1.55 ui-monospace, SFMono-Regular, Consolas, monospace; tab-size: 8; }
  .help { margin: 10px 0 0; color: #3e4a59; font-size: .92rem; }
  .footer { margin-top: 24px; padding-top: 14px; border-top: 1px solid #c5ccd5; color: #3e4a59; font-size: .9rem; }
  .footer a { color: #174a78; font-weight: 700; }
  .footer a:focus-visible { outline: 3px solid #f0b429; outline-offset: 3px; }
  @media (max-width: 480px) { button { flex: 1 1 100%; } .reverse-capsule { width: 100%; flex-wrap: wrap; justify-content: space-between; } #reverse-zone { flex: 1 1 auto; } #reverse-family { margin-top: 4px; } textarea { min-height: 62vh; } }
</style>
</head>
<body>
<main>
  <h1>Technitium zone file sorter (ipv4/ipv6 edition)</h1>
  <p class="intro">Paste, drag &amp; drop or upload a Technitium zone file, then choose how to sort its host records.</p>
  <label class="label" for="zone">Paste, drag &amp; drop or upload a <a href="https://technitium.com/dns/" target="_blank" rel="noopener noreferrer">Technitium</a> zone file</label>
  <div class="actions" role="group" aria-label="Sort and file actions">
    <button id="by-name" type="button" aria-pressed="true">BY NAME</button>
    <button id="by-ip" type="button" aria-pressed="false">BY IP</button>
    <button id="copy" type="button">COPY</button>
    <button id="save" type="button">SAVE</button>
    <button id="upload" type="button">UPLOAD</button>
    <span class="reverse-capsule">
      <button id="reverse-zone" type="button">REVERSE ZONE</button>
      <label class="prefix-tag" for="reverse-prefix">PREFIX</label>
      <input id="reverse-prefix" type="text" value="/24" inputmode="text" aria-label="PREFIX">
      <select id="reverse-family" aria-label="Reverse IP family" disabled>
        <option value="4">IPv4</option>
        <option value="6">IPv6</option>
      </select>
    </span>
    <input id="file-input" type="file" accept=".zone,.txt,text/plain">
  </div>
  <div id="status" role="status" aria-live="polite"></div>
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
  <p class="help" id="help">Choosing either sort button sorts the contents immediately. The sort runs locally in your browser; the zone file is not sent to any server. Use COPY to copy the zone or SAVE to download a .zone file named after $ORIGIN. REVERSE ZONE generates IPv4 (in-addr.arpa) or IPv6 (ip6.arpa) reverse zones using PREFIX.</p>
  <footer class="footer">© Copyleft Stéphane Tsacas - <a href="https://www.yichnal.fr" target="_blank" rel="noopener noreferrer">yichnal.fr</a> - <a href="https://github.com/yichnal/technitium-zone-sorter" target="_blank" rel="noopener noreferrer">GitHub</a> - 2026 - v1.11.0</footer>
</main>
<script>
(() => {
  const DEMO_ZONE = [
    '$ORIGIN example.com.',
    '@                     900       IN  SOA           dns-server hostadmin 2026120501 900 300 604800 900',
    '@                     14400     IN  NS            ns1',
    '@                     14400     IN  NS            ns2',
    'host-01               3600      IN  A             192.168.0.1',
    'host-01               3600      IN  AAAA          fd00:db8:0::1',
    'web-01                3600      IN  CNAME         host-01',
    'www                   3600      IN  CNAME         web-01',
    'host-02               3600      IN  A             192.168.0.2',
    'host-02               3600      IN  AAAA          fd00:db8:0::2',
    'host-03               3600      IN  A             192.168.0.3',
    'db-01                 3600      IN  A             192.168.0.4',
    'db-01                 3600      IN  AAAA          fd00:db8:0::4',
    'cache-01              3600      IN  A             192.168.0.5',
    'cache-01              3600      IN  AAAA          fd00:db8:0::5',
    'mail-01               3600      IN  A             192.168.0.6',
    'vpn-01                3600      IN  A             192.168.0.7',
    'gw-14                 3600      IN  A             192.168.0.14',
    'router                3600      IN  CNAME         gw-14',
    'fw-15                 3600      IN  A             192.168.0.15'
  ].join('\\n');

  const textarea = document.getElementById('zone');
  const nameButton = document.getElementById('by-name');
  const ipButton = document.getElementById('by-ip');
  const copyButton = document.getElementById('copy');
  const saveButton = document.getElementById('save');
  const uploadButton = document.getElementById('upload');
  const fileInput = document.getElementById('file-input');
  const prefixInput = document.getElementById('reverse-prefix');
  const familySelect = document.getElementById('reverse-family');
  const reverseZoneButton = document.getElementById('reverse-zone');
  const tryDemoLink = document.getElementById('try-demo');
  const status = document.getElementById('status');
  let exampleCleared = false;
  let savedForwardZone = null;
  let inReverseView = false;
  let userEditedPrefix = false;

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
    if (type === 'A' && ipv4ToBigInt(data) === null) return null;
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

  function bigIntToNibbles(ip128) {
    const hex = ip128.toString(16).padStart(32, '0');
    return hex.split('');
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

  function octetsToBigInt(octs) {
    return (BigInt(octs[0]) << 24n) | (BigInt(octs[1]) << 16n) | (BigInt(octs[2]) << 8n) | BigInt(octs[3]);
  }

  function uint32ToOctets(val) {
    const u = Number(BigInt(val) & 0xffffffffn) >>> 0;
    return [(u >>> 24) & 255, (u >>> 16) & 255, (u >>> 8) & 255, u & 255];
  }

  function extractPtrIpKey(owner, origin) {
    const full = canonicalName(owner, origin);
    const v4Match = full.match(/^(\\d+(?:\\.\\d+){0,3})\\.in-addr\\.arpa$/);
    if (v4Match) {
      const labels = v4Match[1].split('.').map(Number);
      const octets = [...labels].reverse();
      while (octets.length < 4) octets.push(0);
      return { family: 4, value: octetsToBigInt(octets) };
    }
    const v6Match = full.match(/^([0-9a-f](?:\\.[0-9a-f]){0,31})\\.ip6\\.arpa$/i);
    if (v6Match) {
      const nibblesReversed = v6Match[1].toLowerCase().split('.');
      const nibbles = [...nibblesReversed].reverse();
      while (nibbles.length < 32) nibbles.push('0');
      return { family: 6, value: BigInt('0x' + nibbles.join('')) };
    }
    return null;
  }

  function sortReverseZone(lines, header, ptrRecords, cnameRecords, origin, mode) {
    const sortedPtr = [...ptrRecords].sort((a, b) => {
      if (mode === 'name') {
        const byFqdn = compareText(a.target, b.target);
        return byFqdn || compareText(a.owner, b.owner) || compareText(a.line, b.line);
      }
      const keyA = extractPtrIpKey(a.owner, origin);
      const keyB = extractPtrIpKey(b.owner, origin);
      if (keyA && keyB) {
        if (keyA.family !== keyB.family) return keyA.family - keyB.family;
        if (keyA.value !== keyB.value) return keyA.value < keyB.value ? -1 : 1;
      }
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

    if (mode === 'name') {
      const allRecords = [
        ...addressRecords,
        ...cnameRecords,
        ...ptrRecords
      ].sort((a, b) => compareText(a.owner, b.owner) || compareText(a.line, b.line));
      return [...header, ...allRecords.map(record => record.line)].join('\\n');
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
    roots.sort((a, b) => {
      const firstA = byOwner.get(a)[0];
      const firstB = byOwner.get(b)[0];
      const result = compareAddressRecords(firstA, firstB);
      return result || compareText(a, b);
    });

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

  function detectIssues(text) {
    const lines = text.replace(/\\r\\n?/g, '\\n').split('\\n');
    let origin = '';
    const ipOwners = new Map();
    const ownerTypes = new Map();
    const cnameTargets = new Map();
    const issues = [];

    for (let i = 0; i < lines.length; i++) {
      const lineNum = i + 1;
      const rawNoComment = lines[i].split(';', 1)[0];
      const trimmed = rawNoComment.trim();
      if (!trimmed) continue;

      const origMatch = trimmed.match(/^\\$ORIGIN\\s+(\\S+)/i);
      if (origMatch) {
        const val = origMatch[1].toLowerCase();
        origin = val.endsWith('.') ? val.slice(0, -1) : val;
        continue;
      }
      if (trimmed.startsWith('$')) continue;

      const fields = trimmed.split(/\\s+/);
      if (fields.length < 3) continue;
      const owner = canonicalName(fields[0], origin);
      let typeIndex = -1;
      for (let j = 1; j < Math.min(fields.length, 5); j++) {
        const up = fields[j].toUpperCase();
        if (['A', 'AAAA', 'CNAME', 'PTR', 'NS', 'MX', 'TXT', 'SRV'].includes(up)) {
          typeIndex = j;
          break;
        }
      }
      if (typeIndex < 0 || !fields[typeIndex + 1]) continue;
      const rtype = fields[typeIndex].toUpperCase();
      const rdata = fields[typeIndex + 1];

      if (!ownerTypes.has(owner)) ownerTypes.set(owner, new Set());
      ownerTypes.get(owner).add(rtype);

      if (rtype === 'CNAME') {
        cnameTargets.set(owner, canonicalName(rdata, origin));
      }

      if (rtype === 'A' || rtype === 'AAAA') {
        const normIp = rtype === 'A'
          ? (ipv4ToBigInt(rdata) !== null ? ipv4ToBigInt(rdata).toString() : null)
          : (ipv6ToBigInt(rdata) !== null ? ipv6ToBigInt(rdata).toString(16) : null);
        if (normIp) {
          if (!ipOwners.has(normIp)) ipOwners.set(normIp, []);
          ipOwners.get(normIp).push({ owner, rdata, lineNum });
        }
      }
    }

    for (const [owner, types] of ownerTypes.entries()) {
      if (types.has('CNAME') && types.size > 1) {
        issues.push('Conflict: ' + owner + ' has CNAME alongside ' + [...types].filter(t => t !== 'CNAME').join(', ') + '.');
      }
    }

    for (const [owner, target] of cnameTargets.entries()) {
      if (target === owner) {
        issues.push('Self-loop: CNAME ' + owner + ' points to itself.');
      } else if (cnameTargets.has(target)) {
        const visited = new Set([owner, target]);
        let cur = cnameTargets.get(target);
        while (cur) {
          if (cur === owner) {
            issues.push('CNAME loop detected involving ' + owner + '.');
            break;
          }
          if (visited.has(cur)) break;
          visited.add(cur);
          cur = cnameTargets.get(cur);
        }
      }
    }

    for (const entries of ipOwners.values()) {
      if (entries.length > 1) {
        const summary = entries.map(e => e.owner + ' (line ' + e.lineNum + ')').join(', ');
        issues.push('Duplicate IP ' + entries[0].rdata + ' used by: ' + summary + '.');
      }
    }

    return issues;
  }

  function appendIssuesToStatus(baseMsg, text) {
    const issues = detectIssues(text);
    if (!issues.length) return baseMsg;
    return baseMsg + '\\nIssues (' + issues.length + '): ' + issues.join(' | ');
  }

  function parsePrefixVal(raw, maxBits = 32) {
    if (typeof raw !== 'string') return null;
    const m = raw.trim().match(/^\\/?(\\d{1,3})$/);
    if (!m) return null;
    const n = Number(m[1]);
    if (!Number.isInteger(n) || n < 1 || n > maxBits) return null;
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

  function inferPrefixFromText(text, family) {
    const lines = text.replace(/\\r\\n?/g, '\\n').split('\\n');
    const aOctets = [];
    const aaaaList = [];
    for (const line of lines) {
      const clean = line.split(';', 1)[0].trim();
      if (!clean || clean.startsWith('$')) continue;
      const tokens = clean.split(/\\s+/);
      for (let i = 1; i < Math.min(tokens.length - 1, 6); i++) {
        const up = tokens[i].toUpperCase();
        if (up === 'A') {
          const octs = parseIpv4Parts(tokens[i + 1]);
          if (octs) aOctets.push(octs);
          break;
        }
        if (up === 'AAAA') {
          const v6 = ipv6ToBigInt(tokens[i + 1]);
          if (v6 !== null) aaaaList.push(v6);
          break;
        }
      }
    }
    if (family === 6 || (!aOctets.length && aaaaList.length)) return '/64';
    if (!aOctets.length) return '/24';
    if (aOctets.every(o => o[0] === 10)) return '/8';
    if (aOctets.every(o => o[0] === 172 && o[1] >= 16 && o[1] <= 31)) return '/16';
    if (aOctets.every(o => o[0] === 192 && o[1] === 168)) return '/24';
    return '/24';
  }

  function detectAddressFamilies(text) {
    const parsed = parseForwardForReverse(text);
    const hasV4 = parsed.aList.length > 0;
    const hasV6 = parsed.aaaaList.length > 0;
    return { hasV4, hasV6 };
  }

  function syncFamilySelector(forceDefaultPrefix = false) {
    const { hasV4, hasV6 } = detectAddressFamilies(textarea.value);
    if (hasV4 && hasV6) {
      familySelect.disabled = false;
    } else if (hasV6) {
      familySelect.value = '6';
      familySelect.disabled = true;
    } else {
      familySelect.value = '4';
      familySelect.disabled = true;
    }
    if (forceDefaultPrefix || !userEditedPrefix) {
      const activeFamily = Number(familySelect.value) === 6 ? 6 : 4;
      prefixInput.value = inferPrefixFromText(textarea.value, activeFamily);
    }
  }

  function parseForwardForReverse(inputText) {
    const lines = inputText.replace(/\\r\\n?/g, '\\n').split('\\n');
    let origin = '';
    let defaultTtl = 3600;
    let lastOwner = '@';
    let soa = null;
    const nsList = [];
    const aList = [];
    const aaaaList = [];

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

      let fqdn;
      if (owner === '@') fqdn = origin || '@.';
      else if (owner.endsWith('.')) fqdn = owner;
      else fqdn = origin ? owner + '.' + origin : owner + '.';

      if (rtype === 'SOA' && !soa) {
        soa = { ttl, rdata };
      } else if (rtype === 'NS') {
        nsList.push({ ttl, rdata });
      } else if (rtype === 'A') {
        const octs = parseIpv4Parts(rdata[0]);
        if (!octs) {
          return { error: 'Invalid IPv4 address in A record for ' + owner + '. Original content kept.' };
        }
        aList.push({
          fqdn,
          ttl,
          octets: octs,
          ipBigInt: octetsToBigInt(octs)
        });
      } else if (rtype === 'AAAA') {
        const v6 = ipv6ToBigInt(rdata[0]);
        if (v6 === null) {
          return { error: 'Invalid IPv6 address in AAAA record for ' + owner + '. Original content kept.' };
        }
        aaaaList.push({
          fqdn,
          ttl,
          ipBigInt: v6
        });
      }
    }

    return { origin, defaultTtl, soa, nsList, aList, aaaaList };
  }

  function makeReverseSpecV4(net32, prefixLen) {
    const netOcts = uint32ToOctets(net32);
    if (prefixLen % 8 === 0) {
      const count = prefixLen / 8;
      return {
        rfc2317: false,
        prefixLen,
        reverseOrigin: netOcts.slice(0, count).reverse().join('.') + '.in-addr.arpa.'
      };
    }

    const blockSize = 2 ** (32 - prefixLen);
    const startOcts = uint32ToOctets(BigInt(net32));
    const endOcts = uint32ToOctets(BigInt(net32) + BigInt(blockSize - 1));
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

  function ptrOwnerV4(ip32, spec) {
    const octs = uint32ToOctets(ip32);
    if (!spec.rfc2317) {
      const hostParts = octs.slice(spec.prefixLen / 8).reverse();
      return hostParts.length ? hostParts.join('.') : '@';
    }
    if (spec.prefixLen >= 24) {
      return octs[3] + '.' + spec.reverseOrigin;
    }
    return [...octs].reverse().join('.') + '.in-addr.arpa.';
  }

  function buildZoneHeader(reverseOrigin, parsed) {
    const out = ['$ORIGIN ' + reverseOrigin];
    const primaryNsRaw = parsed.nsList[0].rdata[0] || ('ns1.' + reverseOrigin);
    const primaryNs = primaryNsRaw.endsWith('.') ? primaryNsRaw : primaryNsRaw + '.';
    const hostmaster = 'hostmaster.' + reverseOrigin;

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
    return out;
  }

  function runReverseZone() {
    if (inReverseView && savedForwardZone !== null) {
      textarea.value = savedForwardZone;
      inReverseView = false;
      savedForwardZone = null;
      syncFamilySelector(false);
      status.textContent = appendIssuesToStatus('Restored original forward zone.', textarea.value);
      return;
    }

    const rawText = textarea.value;
    if (!rawText || !rawText.trim()) {
      status.textContent = 'Zone is empty. Original content kept.';
      return;
    }

    const parsed = parseForwardForReverse(rawText);
    if (parsed.error) {
      status.textContent = parsed.error;
      return;
    }

    if (!parsed.nsList.length) {
      status.textContent = 'No NS records found in forward zone. Original content kept.';
      return;
    }

    const hasV4 = parsed.aList.length > 0;
    const hasV6 = parsed.aaaaList.length > 0;

    if (!hasV4 && !hasV6) {
      status.textContent = 'No A or AAAA records found for PTR generation. Original content kept.';
      return;
    }

    let chosenFamily = 4;
    if (hasV4 && hasV6) {
      chosenFamily = Number(familySelect.value) === 6 ? 6 : 4;
    } else if (hasV6) {
      chosenFamily = 6;
    }

    if (chosenFamily === 6) {
      const prefixLen6 = parsePrefixVal(prefixInput.value, 128);
      if (prefixLen6 === null) {
        status.textContent = 'Invalid IPv6 prefix: enter a value from /1 to /128. Original content kept.';
        return;
      }
      const hostBits = 128 - prefixLen6;
      const mask128 = ((1n << 128n) - 1n) ^ ((1n << BigInt(hostBits)) - 1n);
      const expectedNet6 = parsed.aaaaList[0].ipBigInt & mask128;
      for (const item of parsed.aaaaList) {
        if ((item.ipBigInt & mask128) !== expectedNet6) {
          status.textContent = 'IPv6 AAAA records span multiple networks for /' + prefixLen6 + '. Original content kept.';
          return;
        }
      }
      const nibbleCount = Math.floor(prefixLen6 / 4);
      const allNibbles = bigIntToNibbles(expectedNet6);
      const zoneNibbles = allNibbles.slice(0, nibbleCount).reverse();
      const reverseOrigin6 = zoneNibbles.length ? zoneNibbles.join('.') + '.ip6.arpa.' : 'ip6.arpa.';

      const sorted6 = [...parsed.aaaaList].sort((a, b) => (a.ipBigInt < b.ipBigInt ? -1 : a.ipBigInt > b.ipBigInt ? 1 : compareText(a.fqdn, b.fqdn)));
      const out6 = buildZoneHeader(reverseOrigin6, parsed);
      for (const item of sorted6) {
        const revAll = bigIntToNibbles(item.ipBigInt).reverse();
        const hostNibbles = revAll.slice(nibbleCount);
        const owner6 = hostNibbles.length ? hostNibbles.join('.') : '@';
        const target = item.fqdn.endsWith('.') ? item.fqdn : item.fqdn + '.';
        out6.push(owner6.padEnd(22, ' ') + item.ttl + '      IN  PTR           ' + target);
      }

      savedForwardZone = rawText;
      inReverseView = true;
      textarea.value = out6.join('\\n');
      exampleCleared = true;
      const note6 = hasV4 ? ' (IPv4 A records excluded)' : '';
      status.textContent = 'Generated IPv6 reverse zone ' + reverseOrigin6 + ' (' + sorted6.length + ' PTR)' + note6 + '. Click REVERSE ZONE again to return.';
      return;
    }

    const prefixLen = parsePrefixVal(prefixInput.value, 32);
    if (prefixLen === null) {
      status.textContent = 'Invalid prefix: enter a value from /1 to /32. Original content kept.';
      return;
    }

    const mask32 = (0xffffffff << (32 - prefixLen)) >>> 0;
    const expectedNet = Number(parsed.aList[0].ipBigInt & BigInt(mask32)) >>> 0;
    for (const item of parsed.aList) {
      const itemNet = Number(item.ipBigInt & BigInt(mask32)) >>> 0;
      if (itemNet !== expectedNet) {
        status.textContent = 'IPv4 A records span multiple networks for /' + prefixLen + '. Original content kept.';
        return;
      }
    }

    const spec = makeReverseSpecV4(expectedNet, prefixLen);
    const sorted = [...parsed.aList].sort((a, b) => (a.ipBigInt < b.ipBigInt ? -1 : a.ipBigInt > b.ipBigInt ? 1 : compareText(a.fqdn, b.fqdn)));

    const out = buildZoneHeader(spec.reverseOrigin, parsed);
    const cnames = [];
    for (const item of sorted) {
      const owner = ptrOwnerV4(Number(item.ipBigInt), spec);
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

    const note4 = hasV6 ? ' (IPv6 AAAA records excluded)' : '';

    if (spec.rfc2317) {
      const nsDel = parsed.nsList.map(ns => {
        const nsTarget = ns.rdata.join(' ').endsWith('.') ? ns.rdata.join(' ') : ns.rdata.join(' ') + '.';
        const nsTtl = ns.ttl || parsed.defaultTtl || 3600;
        return spec.childLabel.padEnd(22, ' ') + nsTtl + '     IN  NS            ' + nsTarget;
      });
      let msg = 'Generated RFC 2317 zone ' + spec.reverseOrigin + note4 + '. Parent ' + spec.parentZone + ' NS: ' + nsDel.join(' ; ');
      if (cnames.length) msg += ' | CNAMEs: ' + cnames.join(' ; ');
      status.textContent = msg;
    } else {
      status.textContent = 'Generated reverse zone ' + spec.reverseOrigin + ' (' + sorted.length + ' PTR)' + note4 + '. Click REVERSE ZONE again to return.';
    }
  }

  async function loadFile(file) {
    if (!file) return;
    try {
      const contents = await file.text();
      clearSavedForward();
      userEditedPrefix = false;
      textarea.value = contents;
      exampleCleared = true;
      syncFamilySelector(true);
      status.textContent = appendIssuesToStatus('Loaded ' + file.name + '.', contents);
    } catch (error) {
      status.textContent = 'Cannot read this file.';
    }
  }

  function loadDemoZone(event) {
    if (event) event.preventDefault();
    clearSavedForward();
    userEditedPrefix = false;
    textarea.value = DEMO_ZONE;
    exampleCleared = true;
    syncFamilySelector(true);
    status.textContent = appendIssuesToStatus('Loaded demo zone data.', DEMO_ZONE);
  }

  function run(mode) {
    const original = textarea.value;
    const sorted = sortZone(original, mode);
    textarea.value = sorted;
    nameButton.setAttribute('aria-pressed', String(mode === 'name'));
    ipButton.setAttribute('aria-pressed', String(mode === 'ip'));
    const base = mode === 'name' ? 'Sorted by host name.' : 'Sorted by IP address (IPv4 first, then IPv6).';
    status.textContent = appendIssuesToStatus(base, sorted);
  }

  async function copyZone() {
    const text = textarea.value;
    if (!text) {
      status.textContent = 'Nothing to copy: zone is empty.';
      return;
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        textarea.focus();
        textarea.select();
        document.execCommand('copy');
      }
      status.textContent = appendIssuesToStatus('Copied zone to clipboard.', text);
    } catch (err) {
      status.textContent = 'Cannot copy to clipboard.';
    }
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
    status.textContent = appendIssuesToStatus('Downloaded ' + origin + '.zone', textarea.value);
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
    syncFamilySelector(false);
  });

  prefixInput.addEventListener('input', () => {
    userEditedPrefix = true;
  });

  familySelect.addEventListener('change', () => {
    if (!userEditedPrefix) {
      const activeFamily = Number(familySelect.value) === 6 ? 6 : 4;
      prefixInput.value = inferPrefixFromText(textarea.value, activeFamily);
    }
  });

  if (tryDemoLink) {
    tryDemoLink.addEventListener('click', loadDemoZone);
  }
  textarea.addEventListener('change', () => {
    syncFamilySelector(false);
    status.textContent = appendIssuesToStatus('Zone updated.', textarea.value);
  });
  reverseZoneButton.addEventListener('click', runReverseZone);
  nameButton.addEventListener('click', () => run('name'));
  ipButton.addEventListener('click', () => run('ip'));
  copyButton.addEventListener('click', copyZone);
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
