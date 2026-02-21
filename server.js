const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');
const DATA_FILE = path.join(__dirname, 'data', 'leaderboard.json');

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
};

const sanitizeName = (name) => String(name || '').trim().slice(0, 30);

function readLeaderboard() {
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (_error) {
    return [];
  }
}

function writeLeaderboard(entries) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(entries, null, 2));
}

function sendJson(res, status, payload) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(payload));
}

function serveFile(res, filePath) {
  const ext = path.extname(filePath);
  const type = mimeTypes[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }

    res.writeHead(200, { 'Content-Type': type });
    res.end(content);
  });
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname === '/api/leaderboard' && req.method === 'GET') {
    const topFive = readLeaderboard()
      .sort((a, b) => b.score - a.score || a.createdAt - b.createdAt)
      .slice(0, 5);

    sendJson(res, 200, topFive);
    return;
  }

  if (url.pathname === '/api/leaderboard' && req.method === 'POST') {
    let body = '';

    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 1e6) {
        req.socket.destroy();
      }
    });

    req.on('end', () => {
      let parsed = {};
      try {
        parsed = JSON.parse(body || '{}');
      } catch (_error) {
        sendJson(res, 400, { error: 'Invalid JSON body.' });
        return;
      }

      const name = sanitizeName(parsed.name);
      const score = Number(parsed.score);

      if (!name) {
        sendJson(res, 400, { error: 'Name is required.' });
        return;
      }

      if (!Number.isFinite(score) || score < 0 || score > 3) {
        sendJson(res, 400, { error: 'Score must be a number between 0 and 3.' });
        return;
      }

      const entries = readLeaderboard();
      entries.push({ name, score, createdAt: Date.now() });

      const topFive = entries
        .sort((a, b) => b.score - a.score || a.createdAt - b.createdAt)
        .slice(0, 5);

      writeLeaderboard(topFive);
      sendJson(res, 201, topFive);
    });
    return;
  }

  const requestedPath = url.pathname === '/' ? '/index.html' : url.pathname;
  const safePath = path.normalize(requestedPath).replace(/^\.+/, '');
  const filePath = path.join(PUBLIC_DIR, safePath);

  if (filePath.startsWith(PUBLIC_DIR) && fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    serveFile(res, filePath);
    return;
  }

  serveFile(res, path.join(PUBLIC_DIR, 'index.html'));
});

server.listen(PORT, () => {
  console.log(`SPIN server is running on http://localhost:${PORT}`);
});
