'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppSelector } from 'src/hooks';
import HomePage from 'src/page-component/Home/Home.page';
import { BaseLayout } from 'src/layouts';

export default function Home() {
  const user = useAppSelector((state) => state.auth.user);
  const router = useRouter();

  return (
    <BaseLayout>
      <HomePage />
    </BaseLayout>
  );
}