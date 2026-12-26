"use client";

export default function Error({ reset }) {
  return (
    <section className="state-card">
      <p className="eyebrow">Error</p>
      <h1>Something went wrong</h1>
      <p>The page could not be displayed.</p>
      <button type="button" className="primary-button" onClick={() => reset()}>
        Try again
      </button>
    </section>
  );
}
