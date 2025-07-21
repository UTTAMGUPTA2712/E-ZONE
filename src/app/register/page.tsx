'use client';

import RegisterPage from 'src/page-component/Register/Register.page';
import { BaseLayout } from 'src/layouts';

export default function Register() {
  return (
    <BaseLayout>
      <RegisterPage />
    </BaseLayout>
  );
}