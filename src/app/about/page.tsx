'use client';

import AboutPage from 'src/page-component/About/About.page';
import { BaseLayout } from 'src/layouts';

export default function About() {
  return (
    <BaseLayout>
      <AboutPage />
    </BaseLayout>
  );
}