import Link from "next/link";
import { students } from "./students";

export default function Students() {
  return (
    <div>
      <h1>Students</h1>
      <div className="student-list">
        {students.map((student) => (
          <article className="student-card" key={student.id}>
            <div>
              <h2>{student.name}</h2>
              <p>ID: {student.id}</p>
            </div>
            <Link
              href={`/dashboard/students/${student.id}`}
              className="primary-button"
            >
              View Profile
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
