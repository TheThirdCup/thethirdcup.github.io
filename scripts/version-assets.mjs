import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const origin = 'https://assets.invalid';
const js = /\.m?js$/i;
const direct = /\.(?:css|m?js)$/i;
const digest = data => createHash('sha256').update(data).digest('hex').slice(0, 12);
const local = (specifier, from) => {
  if (specifier.startsWith('//') || /^[a-z][\w+.-]*:/i.test(specifier)) return null;
  const url = new URL(specifier, origin + from);
  return url.origin === origin ? url : null;
};
const version = (url, hash, path = url.pathname) => {
  const changed = new URL(url);
  changed.searchParams.set('v', hash);
  return path + changed.search + changed.hash;
};

// Site modules use direct static imports/re-exports or literal dynamic imports.
// Runtime-computed specifiers and assets requested through fetch/new URL are not ESM edges.
function imports(source) {
  const staticImports = /(?:^|[;\n])\s*(?:import\s*(?:[^'";()]*?\bfrom\s*)?|export\s+(?:\*[^'";]*?|\{[^}]*\})\s*from\s*)(['"])([^'"\r\n]+)\1/g;
  const dynamicImports = /\bimport\s*\(\s*(['"])([^'"\r\n]+)\1/g;
  return [...source.matchAll(staticImports), ...source.matchAll(dynamicImports)].map(match => match[2]);
}

export function createAssetVersioner(root) {
  const assets = new Map();
  const graphHashes = new Map();
  function load(path) {
    if (!assets.has(path)) {
      assets.set(path, readFile(new URL(path.slice(1), root)).then(bytes => ({
        bytes,
        imports: js.test(path) ? imports(bytes.toString('utf8')) : [],
      })));
    }
    return assets.get(path);
  }

  async function graph(entry) {
    const files = new Map();
    const edges = new Map();
    async function visit(path) {
      if (files.has(path)) return;
      const asset = await load(path);
      files.set(path, asset.bytes);
      for (const specifier of asset.imports) {
        if (!/^(?:\.{1,2}\/|\/)/.test(specifier)) continue;
        const url = local(specifier, path);
        if (!url || !js.test(url.pathname)) continue;
        edges.set(url.pathname + url.search + url.hash, url);
        await visit(url.pathname);
      }
    }
    await visit(entry);
    return { files, edges };
  }

  function graphHash(entry) {
    if (!graphHashes.has(entry)) {
      graphHashes.set(entry, graph(entry).then(({files}) => {
        // Preserve the original byte hash for standalone files. For a graph, include
        // sorted paths and actual content hashes so traversal order/cycles don't matter.
        if (files.size === 1) return digest(files.get(entry));
        return digest(JSON.stringify([...files.keys()].sort().map(path => [path,
          createHash('sha256').update(files.get(path)).digest('hex'),
        ])));
      }));
    }
    return graphHashes.get(entry);
  }

  return async function versionHtml(html, outputPath) {
    const entries = new Set();
    const edits = [];
    for (const tag of html.matchAll(/<(script|link)\b[^>]*>/gi)) {
      const ref = tag[0].match(tag[1].toLowerCase() === 'script'
        ? /\s+src\s*=\s*(['"])([^'"]+)\1/i : /\s+href\s*=\s*(['"])([^'"]+)\1/i);
      if (!ref) continue;
      const url = local(ref[2], '/' + outputPath);
      if (!url || !direct.test(url.pathname)) continue;
      const isModule = js.test(url.pathname) && /\s+type\s*=\s*(['"])module\1/i.test(tag[0]);
      if (isModule) entries.add(url.pathname);
      const hash = isModule ? await graphHash(url.pathname) : digest((await load(url.pathname)).bytes);
      const replacement = version(url, hash, ref[2].split(/[?#]/)[0]);
      const offset = tag.index + ref.index + ref[0].indexOf(ref[1]) + 1;
      edits.push([offset, ref[2].length, replacement]);
    }
    for (const [offset, length, replacement] of edits.reverse()) {
      html = html.slice(0, offset) + replacement + html.slice(offset + length);
    }

    // A query on the entry URL alone is not inherited by relative imports. Map
    // those resolved URLs (including old manually-versioned ones) before loading
    // any module so that changed leaves cannot be supplied by a warm old cache.
    const mapped = new Map();
    for (const entry of entries) {
      const {edges} = await graph(entry);
      for (const [key, url] of edges) mapped.set(key, version(url, await graphHash(url.pathname)));
    }
    if (mapped.size) {
      const map = JSON.stringify({imports: Object.fromEntries([...mapped.keys()].sort().map(key => [key, mapped.get(key)]))}).replace(/</g, '\\u003c');
      const mapTag = `<script type="importmap">${map}</script>\n`;
      // Keep head metadata (notably charset) early, and load the map before any module.
      const beforeModule = /<script\b[^>]*\stype\s*=\s*(['"])module\1[^>]*>|<\/head\s*>/i;
      if (!beforeModule.test(html)) throw new Error(`${outputPath}: cannot place module import map`);
      html = html.replace(beforeModule, tag => mapTag + tag);
    }
    return html;
  };
}

// Historical CLI alias; importing this module from the builder performs no work.
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  import('./build-locales.mjs').catch(error => {
    console.error(error);
    process.exitCode = 1;
  });
}
