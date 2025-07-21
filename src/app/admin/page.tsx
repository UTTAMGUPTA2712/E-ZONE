'use client';

import AdminPage from 'src/page-component/Admin/Admin.page';
import { BaseLayout } from 'src/layouts';

export default function Admin() {
  return (
    <BaseLayout>
      <AdminPage />
    </BaseLayout>
  );
}