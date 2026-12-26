import Link from "next/link";

export default function DashboardLayout({ children }) {
  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <h2>Overview</h2>
        <nav aria-label="Dashboard navigation">
          <Link href="/dashboard/students">Students</Link>
          <Link href="/dashboard/ssr">SSR</Link>
          <Link href="/dashboard/ssg">SSG</Link>
          <Link href="/dashboard/isr">ISR</Link>
          <Link href="/dashboard/csr">CSR</Link>
          <Link href="/dashboard/settings">Settings</Link>
        </nav>
      </aside>
      <section className="dashboard-content">{children}</section>
    </div>
  );
}
