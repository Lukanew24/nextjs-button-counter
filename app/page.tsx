import Counter from "../components/counter";

export default function Home() {
  return (
    <main className="container">
      <h1 className="title">Soul Reaper Training Console</h1>
      <p className="subtitle">
        Track your spirit pressure with accessible controls.
      </p>

      <section className="panel">
        <h2>Practice Mode</h2>
        <Counter />
      </section>

      <section className="panel">
        <h2>Challenge Mode</h2>
        <Counter initialCount={5} initialStep={2} />
      </section>
    </main>
  );
}