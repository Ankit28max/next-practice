import Link from "next/link";

export default function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      <p>Choose a section from the sidebar to get started.</p>
      <Link href="/dashboard/students" className="primary-button">
        View Students
      </Link>
    </div>
  );
}
