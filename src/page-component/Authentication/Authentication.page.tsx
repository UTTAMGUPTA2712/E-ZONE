import { Box, Button, Stack, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { FormComponent, Loader } from 'src/components';
import { useAppDispatch, useAppSelector, useNotification } from 'src/hooks';
import { database, loginFormFields } from 'src/libs';
import { clearError, Login, logUser } from 'src/store';
import { GoogleLogin, SaveFile, SetDocument } from 'src/utils';

import './Authentication.styles.scss';
import { Google } from '@mui/icons-material';
import Image from 'next/image';
import { TypeWriterEffectComponent } from 'src/components/TypeWriterEffect/TypeWriterEffect';

const AuthenticationPage = () => {
  const user = useAppSelector((state) => state.auth.user);
  const error = useAppSelector((state) => state.auth.error);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({});
  const showNotification = useNotification();
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();
  const router = useRouter();
  const handleForm = async (formdata: any) => {
    setLoading(true);
    await dispatch(Login(formdata));
    setLoading(false);
  };
  const handleLogin = async () => {
    setLoading(true);
    try {
      const data = await GoogleLogin();
      dispatch(logUser(data));
      if (data) showNotification('Login Successful', 'success');
    } catch (err) {
      console.log('err: ', err);
      showNotification('Login Failed', 'error');
    }
    setLoading(false);
  };
  useEffect(() => { if (error) { showNotification(error, 'error'); dispatch(clearError()); } }, [error]);
  useEffect(() => {
    if (user) {
      if (user.role === 'admin') {
        router.replace('/admin');
      } else if (user.role === 'user') {
        router.replace('/student');
      } else {
        router.replace('/');
      }
    }
  }, [user, router]);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: '100vh', justifyContent: 'center', background: '#f7f9fa' }}>
      {loading && <Loader />}
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 3 }}>
        <Image src="/logo192.png" alt="Logo" width={64} height={64} style={{ marginBottom: 12 }} />
        <TypeWriterEffectComponent text={["Welcome to E-ZONE!", "Empowering Digital Learning."]} />
        <Typography variant="h5" sx={{ mt: 2, fontWeight: 700 }}>Sign in to your account</Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2, textAlign: 'center' }}>
          Access your courses, track progress, and more.
        </Typography>
      </Box>
      <Stack gap={2} sx={{ maxWidth: '400px', width: '100%', background: '#fff', p: 4, borderRadius: 3, boxShadow: 2 }}>
        <FormComponent className="form-wrapper" buttonText="Login" buttonFullwidth fields={loginFormFields} formData={formData} setformData={(data) => { setFormData(data); handleForm(data); }} />
        <Button className="google-button" fullWidth onClick={handleLogin} sx={{ mb: 1 }}>
          <Image src="/logo192.png" alt="Google" width={24} height={24} style={{ marginRight: 8, borderRadius: '50%' }} />
          Login with Google
          <Google fontSize="small" style={{ marginLeft: 8 }} />
        </Button>
        <Typography variant="body2" sx={{ textAlign: 'right' }}>
          <a href="#" style={{ color: '#4285F4', textDecoration: 'none' }}>Forgot Password?</a>
        </Typography>
      </Stack>
    </Box>
  );
};

export default AuthenticationPage;
