export default async function handler(req) {
  const url = new URL(req.url);
  const path = url.pathname;
  if (!path.startsWith('/v1')) return new Response('Not Found', { status: 404 });
  const apiKey = process.env.API_KEY;
  const baseUrl = process.env.BASE_URL || "https://api.deepseek.com";
  const target = baseUrl + path;
  const headers = new Headers(req.headers);
  headers.set("Authorization", `Bearer ${apiKey}`);
  return fetch(target, { method: req.method, headers, body: req.body });
}
