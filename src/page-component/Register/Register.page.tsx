import { Box, Button, Stack, Typography } from '@mui/material';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { FormComponent, Loader } from 'src/components';
import { useAppDispatch, useNotification } from 'src/hooks';
import { studentAdmissionFields } from 'src/libs';
import { SetDocument } from 'src/utils';
import { database } from 'src/libs';
import { UserRole } from '../../libs/roles';

import './Register.styles.scss';

const RegisterPage = () => {
  const [loading, setLoading] = useState(false);
  const formRef = useRef<FormHandle | null>(null);
  const [form, setform] = useState({});
  const showNotification = useNotification();
  const router = useRouter();

  const handleForm = async (formdata: any) => {
    try {
      setLoading(true);

      // Validate password confirmation
      if (formdata.password !== formdata.confirmPassword) {
        throw new Error('Passwords do not match!');
      }

      // Create user data
      const data = {
        name: formdata.name,
        email: formdata.email,
        password: formdata.password, // In production, this should be hashed
        role: UserRole.User, // Default role is now from enum
        createdAt: new Date().toISOString()
      };

      await SetDocument(database.user as IndexDbKeysType, data, formdata.email);
      formRef.current?.resetForm();
      setLoading(false);
      setform({});
      showNotification('Registration successful! Please login to continue.', 'success');
      router.push('/login');
    } catch (error: any) {
      setLoading(false);
      showNotification(error?.message as string, 'error');
    }
  };

  return (
    <>
      {loading && <Loader />}
      <Box sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        py: 4
      }}>
        <Stack sx={{
          p: 4,
          gap: 3,
          bgcolor: 'white',
          borderRadius: 2,
          boxShadow: 3,
          width: '100%',
          maxWidth: '500px',
          mx: 2
        }} alignItems="center">
          <Typography textAlign="center" variant="h4" color="primary" gutterBottom>
            Create Your Account
          </Typography>
          <Typography textAlign="center" variant="body1" color="text.secondary" sx={{ mb: 2 }}>
            Join E-Zone Education Center and start your learning journey
          </Typography>
          <FormComponent
            className="form-wrapper"
            sx={{ width: '100%' }}
            fields={studentAdmissionFields}
            formData={form}
            setformData={(data) => { setform(data); handleForm(data); }}
            ref={formRef}
            buttonText="Create Account"
            buttonFullwidth
          />
          <Typography variant="body2" color="text.secondary" textAlign="center">
            Already have an account?{' '}
            <Button
              variant="text"
              onClick={() => router.push('/login')}
              sx={{ textTransform: 'none', p: 0, minWidth: 'auto' }}
            >
              Sign in here
            </Button>
          </Typography>
        </Stack>
      </Box>
    </>
  );
};

export default RegisterPage;
