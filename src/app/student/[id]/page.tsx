'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppSelector } from 'src/hooks';
import StudentIdPage from 'src/pages/StudentId/StudentId.page';
import { BaseLayout } from 'src/layouts';

export default function StudentId({ params }: { params: { id: string } }) {
  const user = useAppSelector((state) => state.auth.user);
  const router = useRouter();

  useEffect(() => {
    if (!user || user?.title !== process.env.REACT_APP_ADMIN_KEY) {
      router.push('/');
    }
  }, [user, router]);

  if (!user || user?.title !== process.env.REACT_APP_ADMIN_KEY) {
    return null;
  }

  return (
    <BaseLayout>
      <StudentIdPage />
    </BaseLayout>
  );
}