'use client';

import Error from 'src/pages/Error/Error.page';
import { BaseLayout } from 'src/layouts';

export default function NotFound() {
  return (
    <BaseLayout>
      <Error />
    </BaseLayout>
  );
}