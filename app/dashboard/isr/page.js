import { cacheLife } from "next/cache";

const API_URL = "https://jsonplaceholder.typicode.com/users";

export default async function IsrPage() {
  "use cache";
  cacheLife({ revalidate: 30 });

  const response = await fetch(API_URL, { cache: "force-cache" });

  if (!response.ok) {
    throw new Error(`Unable to load students (${response.status})`);
  }

  const students = await response.json();
  const generatedAt = new Date().toISOString();

  return (
    <div>
      <h1>Incremental Static Regeneration</h1>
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
    </div>
  );
}
