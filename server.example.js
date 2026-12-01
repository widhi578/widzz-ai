// Contoh backend (Node 18+): node server.example.js
// Set env ANTHROPIC_API_KEY. Simpan API key hanya di server, jangan di browser.
import http from 'node:http';
const SYSTEM = 'Kamu adalah Widz, peliharaan virtual lucu di aplikasi Widzz AI. Balas singkat (1-3 kalimat), nyambung dengan percakapan, tanpa emoji.';
http.createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.end();
  let body = ''; for await (const c of req) body += c;
  const { messages } = JSON.parse(body || '{}');
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-api-key': process.env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({ model: 'claude-sonnet-4-6', max_tokens: 300, system: SYSTEM, messages })
  });
  const j = await r.json();
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify({ text: j.content?.[0]?.text || '' }));
}).listen(8787, () => console.log('http://localhost:8787'));
