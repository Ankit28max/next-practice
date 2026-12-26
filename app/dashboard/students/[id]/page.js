import { Suspense } from "react";
import { notFound } from "next/navigation";
import { students } from "../students";
import BackButton from "./back-button";

export function generateStaticParams() {
  return students.map((student) => ({ id: student.id }));
}

export default function Page({ params }) {
  return (
    <Suspense fallback={<h2>Loading student...</h2>}>
      <StudentProfile params={params} />
    </Suspense>
  );
}

async function StudentProfile({ params }) {
  const { id } = await params;

  const student = students.find((item) => item.id === id);

  if (!student) {
    notFound();
  }

  return (
    <div>
      <h1>{student.name}</h1>
      <p>ID: {student.id}</p>
      <p>Course: {student.course}</p>
      <BackButton />
    </div>
  );
}