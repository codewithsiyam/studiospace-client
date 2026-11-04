// Quick local check: is the Express API reachable, is MongoDB connected, and are there studios?
//   npm run check:api
const base = (process.env.API_URL ?? "http://127.0.0.1:5000").replace(/\/+$/, "");

async function get(path) {
  const res = await fetch(`${base}${path}`, { signal: AbortSignal.timeout(8000) });
  return { status: res.status, json: await res.json().catch(() => null) };
}

try {
  const health = await get("/api/health?deep=1");
  console.log(`API ${base}: HTTP ${health.status}, database ${health.json?.database ?? "unknown"}`);
  const featured = await get("/api/studios/featured");
  const count = featured.json?.data?.length ?? 0;
  console.log(`Featured studios returned: ${count}`);
  if (count === 0) console.log("No studios yet. Run `npm run seed` in studiospace-server.");
} catch (err) {
  console.error(`Cannot reach the API at ${base}: ${err.message}`);
  console.error("Start it with `npm run dev` in studiospace-server (MongoDB must be running).");
  process.exit(1);
}
