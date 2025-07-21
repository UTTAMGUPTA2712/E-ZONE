'use client';

import StudentIdPage from 'src/page-component/StudentId/StudentId.page';
import { BaseLayout } from 'src/layouts';

export default function StudentId({ params }: { params: { id: string } }) {
  return (
    <BaseLayout>
      <StudentIdPage />
    </BaseLayout>
  );
}