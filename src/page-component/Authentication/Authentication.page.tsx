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

const AuthenticationPage = () => {
  const user = useAppSelector((state) => state.auth.user);
  const error = useAppSelector((state) => state.auth.error);
  const [loading, setLoading] = useState(false);
  const [form, setform] = useState({});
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
  useEffect(() => { if (user) router.push('/'); }, [user, router]);

  return (
    <Box>
      {loading && <Loader />}
      <Stack gap={2} sx={{ maxWidth: '400px', margin: '30px', }}>
        <FormComponent className="form-wrapper" buttonText="Login" buttonFullwidth fields={loginFormFields} formData={form} setformData={(data) => { setform(data); handleForm(data); }} />
        <Button className="google-button" fullWidth onClick={handleLogin}>
          Login with Google
          <Google fontSize="small" />
        </Button>
      </Stack>
    </Box>
  );
};

export default AuthenticationPage;
