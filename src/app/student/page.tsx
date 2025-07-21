'use client';

import { BaseLayout } from "src/layouts";
import StudentPage from "src/page-component/Student/Student.page";
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppSelector } from 'src/hooks';


export default function Student() {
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
      <StudentPage />
    </BaseLayout>
  );
}