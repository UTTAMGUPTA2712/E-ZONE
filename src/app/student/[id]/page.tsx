'use client';
import StudentIdPage from 'src/page-component/StudentId/StudentId.page';

export default function StudentId({ params }: { params: { id: string } }) {
  return (
    <StudentIdPage />
  );
}