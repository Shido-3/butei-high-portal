export default async function Home() {
  const res = await fetch(
    `${process.env.API_BASE_URL}/api/health`,
    { cache: "no-store" }
  );

  const data = await res.json();

  return (
    <main style={{ padding: 24 }}>
      <h1>Next + FastAPI</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </main>
  );
}
