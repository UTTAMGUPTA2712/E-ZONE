'use client';

import Error from 'src/page-component/Error/Error.page';
import { BaseLayout } from 'src/layouts';

export default function NotFound() {
  return (
    <BaseLayout>
      <Error />
    </BaseLayout>
  );
}