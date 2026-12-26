"use client";

import { useEffect, useState } from "react";

const API_URL = "https://jsonplaceholder.typicode.com/users";

export default function CsrPage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadStudents() {
      try {
        const response = await fetch(API_URL, { signal: controller.signal });

        if (!response.ok) {
          throw new Error(`Unable to load students (${response.status})`);
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("The student response was not a list");
        }

        setStudents(data);
      } catch (fetchError) {
        if (fetchError.name !== "AbortError") {
          setError(fetchError.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadStudents();

    return () => controller.abort();
  }, []);

  return (
    <div>
      <h1>Client-Side Rendering</h1>
      {loading && <p>Loading students...</p>}
      {error && <p role="alert">Error: {error}</p>}
      {!loading && !error && (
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
      )}
    </div>
  );
}
