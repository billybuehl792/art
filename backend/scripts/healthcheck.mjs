const port = process.env.BE_PORT;
const url = `http://127.0.0.1:${port}/api/health`;

try {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP: ${res.status}`);
  process.exit(0);
} catch (error) {
  console.error("Healthcheck failed:", error.message);
  process.exit(1);
}
