export default function Loading() {
  return (
    <section className="state-card" aria-live="polite">
      <div className="loading-spinner" aria-hidden="true" />
      <p>Loading...</p>
    </section>
  );
}
