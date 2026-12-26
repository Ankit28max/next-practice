import Link from "next/link";

export default function Home() {
  return (
    <section className="page-card hero">
      <p className="eyebrow">Welcome</p>
      <h1>Student Portal</h1>
      <p>
        Manage student profiles, review dashboard information, and update portal
        settings.
      </p>
      <Link href="/dashboard" className="primary-button">
        Open Dashboard
      </Link>
    </section>
  );
}
