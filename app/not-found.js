import Link from "next/link";

export default function NotFound() {
  return (
    <section className="state-card">
      <p className="eyebrow">404</p>
      <h1>Page not found</h1>
      <p>The requested page does not exist.</p>
      <Link href="/" className="primary-button">
        Go Home
      </Link>
    </section>
  );
}
