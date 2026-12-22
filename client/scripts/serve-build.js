/* eslint-disable no-console */
/**
 * Serves build/ the way Netlify does, for testing before a deploy:
 * an existing file is served as-is; otherwise build/_redirects is applied
 * (200 rewrites, 301/302 redirects, trailing * splats); otherwise 404.html
 * with a 404 status. No JavaScript is run on the server.
 *   node scripts/serve-build.js [port]
 */
const http = require('http');
const fs = require('fs');
const path = require('path');

const BUILD = path.resolve(__dirname, '..', 'build');
const PORT = Number(process.argv[2]) || 5050;
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg',
  '.png': 'image/png', '.ico': 'image/x-icon', '.map': 'application/json',
};

const rules = fs
  .readFileSync(path.join(BUILD, '_redirects'), 'utf8')
  .split('\n')
  .map((l) => l.trim())
  .filter((l) => l && !l.startsWith('#'))
  .map((l) => {
    const [from, to, status = '301'] = l.split(/\s+/);
    return { from, to, status: parseInt(status, 10) };
  });

const fileFor = (urlPath) => {
  const file = path.join(BUILD, decodeURIComponent(urlPath));
  if (!file.startsWith(BUILD)) return null;
  return fs.existsSync(file) && fs.statSync(file).isFile() ? file : null;
};

const send = (res, status, file) => {
  res.writeHead(status, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
};

http
  .createServer((req, res) => {
    const urlPath = new URL(req.url, 'http://localhost').pathname;
    const direct = fileFor(urlPath === '/' ? '/index.html' : urlPath);
    if (direct) return send(res, 200, direct);

    for (const r of rules) {
      const splat = r.from.endsWith('*');
      // Netlify ignores a trailing slash when matching a rule (/page/ matches /page)
      const bare = urlPath.length > 1 ? urlPath.replace(/\/+$/, '') : urlPath;
      const match = splat ? urlPath.startsWith(r.from.slice(0, -1)) : bare === r.from;
      if (!match) continue;
      const target = splat ? r.to.replace(':splat', urlPath.slice(r.from.length - 1)) : r.to;
      if (r.status === 200) {
        const file = fileFor(target);
        if (file) return send(res, 200, file);
        continue;
      }
      res.writeHead(r.status, { Location: target });
      return res.end();
    }
    return send(res, 404, path.join(BUILD, '404.html'));
  })
  .listen(PORT, () => console.log(`Serving build/ like Netlify on http://localhost:${PORT}`));
