const http = require('http');
const fs = require('fs');
const path = require('path');
const cp = require('child_process');

const root = __dirname;
const preferredPort = Number(process.env.PORT) || 8765;
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.glb': 'model/gltf-binary',
  '.png': 'image/png',
  '.wav': 'audio/wav',
  '.txt': 'text/plain; charset=utf-8'
};

const server = http.createServer((req, res) => {
  let rel;
  try {
    rel = decodeURIComponent(new URL(req.url, 'http://127.0.0.1').pathname).replace(/^\/+/, '') || 'index.html';
  } catch {
    res.writeHead(400);
    return res.end();
  }

  const file = path.resolve(root, rel);
  if (file !== root && !file.startsWith(root + path.sep)) {
    res.writeHead(403);
    return res.end();
  }

  fs.readFile(file, (err, data) => {
    if (err) {
      res.writeHead(404);
      return res.end('Not found');
    }
    res.writeHead(200, {
      'Content-Type': types[path.extname(file).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': 'no-store',
      'Cross-Origin-Resource-Policy': 'same-origin'
    });
    res.end(data);
  });
});

server.on('listening', () => {
  const address = server.address();
  const url = `http://127.0.0.1:${address.port}/`;
  console.log(`ASHEN CROWN is running at ${url}  (Ctrl+C to stop)`);
  if (process.env.ASHEN_CROWN_NO_OPEN !== '1') {
    cp.exec(`start "" "${url}"`);
  }
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE' && server.address() === null) {
    console.log(`Port ${preferredPort} is already in use; finding another local port...`);
    server.listen(0, '127.0.0.1');
    return;
  }
  console.error('Could not start the ASHEN CROWN game server:', err.message);
  process.exitCode = 1;
});

server.listen(preferredPort, '127.0.0.1');
