// © Copyleft Stéphane Tsacas - yichnal.fr - 2026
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
  .actions { display: flex; flex-wrap: wrap; gap: 12px; margin: 0 0 12px; }
  button { min-height: 48px; min-width: 150px; padding: 10px 20px; border: 3px solid transparent; border-radius: 8px; color: white; font-size: 1rem; font-weight: 800; letter-spacing: .035em; cursor: pointer; transition: border-color .12s ease, box-shadow .12s ease; }
  #by-name { background: #187447; }
  #by-ip { background: #a84300; }
  #save { background: #7041a6; }
  #upload { background: #fff; color: #17202b; border-color: #687586; }
  #file-input { display: none; }
  .drop-hint { margin: 8px 0 0; color: #3e4a59; font-size: .9rem; }
  textarea.drag-over { outline: 4px solid #087e78; outline-offset: 2px; border-color: #087e78; }
  button:hover { border-color: #000; box-shadow: 0 0 0 1px #000; }
  button:focus-visible, textarea:focus-visible { outline: 4px solid #f0b429; outline-offset: 3px; }
  textarea { display: block; width: 100%; min-height: 58vh; resize: vertical; padding: 16px; border: 2px solid #687586; border-radius: 8px; background: #fff; color: #111827; font: 14px/1.55 ui-monospace, SFMono-Regular, Consolas, monospace; tab-size: 8; }
  .help { margin: 10px 0 0; color: #3e4a59; font-size: .92rem; }
  #status { min-height: 1.5em; margin-top: 10px; font-weight: 650; }
  .footer { margin-top: 24px; padding-top: 14px; border-top: 1px solid #c5ccd5; color: #3e4a59; font-size: .9rem; }
  .footer a { color: #174a78; font-weight: 700; }
  .footer a:focus-visible { outline: 3px solid #f0b429; outline-offset: 3px; }
  @media (max-width: 480px) { button { flex: 1 1 100%; } textarea { min-height: 62vh; } }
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
    <input id="file-input" type="file" accept=".zone,.txt,text/plain">
  </div>
  <textarea id="zone" spellcheck="false" autocapitalize="off" autocomplete="off" aria-describedby="help status">$ORIGIN example.
@                     900       IN  SOA           dns-server hostadmin 2026113001 900 300 604800 900
@                     14400     IN  NS            ns1
@                     14400     IN  NS            ns2
foo                   3600      IN  A             192.168.0.1
alias-foo             3600      IN  CNAME         foo
alias-foo-2           3600      IN  CNAME         alias-foo
bar                   3600      IN  A             192.168.0.2
alias-bar             3600      IN  CNAME         bar</textarea>
  <p class="drop-hint">You can also drag and drop a .zone file directly onto the text area.</p>
  <p class="help" id="help">Choosing either sort button sorts the contents immediately. The sort runs locally in your browser; the zone file is not sent to any server. Use SAVE to download the current contents as a .zone file named after the zone in $ORIGIN.</p>
  <div id="status" role="status" aria-live="polite"></div>
  <footer class="footer">© Copyleft Stéphane Tsacas - <a href="https://www.yichnal.fr" target="_blank" rel="noopener noreferrer">yichnal.fr</a> - 2026</footer>
</main>
<script>
(() => {
  const textarea = document.getElementById('zone');
  const nameButton = document.getElementById('by-name');
  const ipButton = document.getElementById('by-ip');
  const saveButton = document.getElementById('save');
  const uploadButton = document.getElementById('upload');
  const fileInput = document.getElementById('file-input');
  const status = document.getElementById('status');
  let exampleCleared = false;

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
      if (['A', 'AAAA', 'CNAME'].includes(fields[i].toUpperCase())) {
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

  function sortZone(input, mode) {
    const lines = input.replace(/\\r\\n?/g, '\\n').split('\\n');
    const header = [];
    const addressRecords = [];
    const cnameRecords = [];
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
      } else if (record.type === 'CNAME') {
        cnameRecords.push(record);
      } else {
        addressRecords.push(record);
      }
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

  async function loadFile(file) {
    if (!file) return;
    try {
      const contents = await file.text();
      textarea.value = contents;
      exampleCleared = true;
      status.textContent = 'Loaded ' + file.name + '.';
    } catch (error) {
      status.textContent = 'Cannot read this file.';
    }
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
