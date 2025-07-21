'use client';

import { BaseLayout } from "src/layouts";
import StudentPage from "src/page-component/Student/Student.page";


export default function Student() {
  return (
    <BaseLayout>
      <StudentPage />
    </BaseLayout>
  );
}