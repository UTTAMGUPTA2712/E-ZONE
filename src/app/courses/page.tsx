'use client';

import CoursesPage from 'src/page-component/Courses/Courses.page';
import { BaseLayout } from 'src/layouts';

export default function Courses() {
  return (
    <BaseLayout>
      <CoursesPage />
    </BaseLayout>
  );
}