import { notFound } from "next/navigation";
import { students } from "../students";
import BackButton from "./back-button";

export default async function StudentProfile({ params }) {
  const { id } = await params;
  const student = students.find((item) => item.id === id);

  if (!student) {
    notFound();
  }

  return (
    <article className="profile">
      <p className="eyebrow">Student Profile</p>
      <h1>{student.name}</h1>
      <dl>
        <dt>Student ID</dt>
        <dd>{student.id}</dd>
        <dt>Course</dt>
        <dd>{student.course}</dd>
      </dl>
      <BackButton />
    </article>
  );
}
