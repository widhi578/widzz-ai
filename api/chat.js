export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const messages = (req.body?.messages || []).slice(-14);
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': process.env.ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({ model: 'claude-sonnet-4-6', max_tokens: 300, messages })
  });
  const j = await r.json();
  res.json({ text: j.content?.[0]?.text || '' });
}