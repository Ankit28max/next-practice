import Link from "next/link";

export default function StudentNotFound() {
  return (
    <section className="state-card">
      <p className="eyebrow">404</p>
      <h1>Student not found</h1>
      <p>No student matches that ID.</p>
      <Link href="/dashboard/students" className="primary-button">
        View All Students
      </Link>
    </section>
  );
}
