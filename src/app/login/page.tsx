'use client';

import AuthenticationPage from 'src/pages/Authentication/Authentication.page';
import { BaseLayout } from 'src/layouts';

export default function Login() {
  return (
    <BaseLayout>
      <AuthenticationPage />
    </BaseLayout>
  );
}