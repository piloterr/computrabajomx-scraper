// Computrabajo Job API – Node.js example (Node 18+, native fetch, ES module)
// Usage: PILOTERR_API_KEY=your-key node job.mjs

const params = new URLSearchParams({
  "query": "https://mx.computrabajo.com/ofertas-de-trabajo/oferta-de-trabajo-de-contador-desarrolladora-inmobiliaria-en-merida-26880D41CF32442461373E686DCF3405",
});

const response = await fetch(`https://api.piloterr.com/v2/computrabajomx/job?${params}`, {
  headers: { "x-api-key": process.env.PILOTERR_API_KEY },
  signal: AbortSignal.timeout(120_000),
});

if (!response.ok) {
  console.error(`Piloterr error ${response.status}: ${await response.text()}`);
  process.exit(1);
}

console.log(JSON.stringify(await response.json(), null, 2));
