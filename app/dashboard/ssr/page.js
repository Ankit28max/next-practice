import { Suspense } from "react";
import { io } from "next/cache";

const API_URL = "https://jsonplaceholder.typicode.com/users";

export default function SsrPage() {
  return (
    <div>
      <h1>Server-Side Rendering</h1>
      <Suspense fallback={<p>Loading students...</p>}>
        <SsrStudents />
      </Suspense>
    </div>
  );
}

async function SsrStudents() {
  const response = await fetch(API_URL, { cache: "no-store" });

  if (!response.ok) {
    throw new Error(`Unable to load students (${response.status})`);
  }

  const students = await response.json();
  await io();
  const generatedAt = new Date().toISOString();

  return (
    <>
      <p>Generated at: {generatedAt}</p>
      <div className="student-list">
        {students.map((student) => (
          <article className="student-card" key={student.id}>
            <div>
              <h2>{student.name}</h2>
              <p>{student.email}</p>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
