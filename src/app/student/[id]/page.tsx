'use client';

import StudentIdPage from 'src/page-component/StudentId/StudentId.page';
import { BaseLayout } from 'src/layouts';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppSelector } from 'src/hooks';

export default function StudentId({ params }: { params: { id: string } }) {
  const user = useAppSelector((state) => state.auth.user);
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.replace('/login');
    } else if (user.role !== 'student') {
      router.replace('/profile');
    }
  }, [user, router]);

  if (!user || user.role !== 'student') return null;

  return (
    <BaseLayout>
      <StudentIdPage />
    </BaseLayout>
  );
}