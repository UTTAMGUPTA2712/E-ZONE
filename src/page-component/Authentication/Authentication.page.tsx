import { Box, Button, Stack, Typography, Container, Paper, useTheme, useMediaQuery } from '@mui/material';
import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { FormComponent, Loader } from 'src/components';
import { useAppDispatch, useAppSelector, useNotification } from 'src/hooks';
import { database, loginFormFields } from 'src/libs';
import { clearError, Login, logUser } from 'src/store';
import { GoogleLogin, SaveFile, SetDocument } from 'src/utils';

import './Authentication.styles.scss';
import { Google, School } from '@mui/icons-material';
import Image from 'next/image';
import { TypeWriterEffectComponent } from 'src/components/TypeWriterEffect/TypeWriterEffect';

const AuthenticationPage = () => {
  const user = useAppSelector((state) => state.auth.user);
  const error = useAppSelector((state) => state.auth.error);
  const loading = useAppSelector((state) => state.auth.loading);
  const [formData, setFormData] = useState({});
  const showNotification = useNotification();
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();
  const router = useRouter();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const handleForm = async (formdata: any) => {
    const result = await dispatch(Login(formdata));
    if (Login.fulfilled.match(result)) {
      showNotification('Login Successful', 'success');
    }
  };
  
  const handleLogin = async () => {
    try {
      const data = await GoogleLogin();
      dispatch(logUser(data));
      if (data) showNotification('Login Successful', 'success');
    } catch (err) {
      console.log('err: ', err);
      showNotification('Login Failed', 'error');
    }
  };
  
  useEffect(() => { if (error) { showNotification(error, 'error'); dispatch(clearError()); } }, [error]);
  
  useEffect(() => {
    if (user) {
      if (user.role === 'admin') {
        router.replace('/admin');
      } else if (user.role === 'student') {
        router.replace('/courses');
      } else {
        router.replace('/profile');
      }
    }
  }, [user, router]);

  return (
    <Box sx={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      py: { xs: 2, md: 4 }
    }}>
      {loading && <Loader />}
      <Container maxWidth="sm">
        <Paper 
          elevation={24}
          sx={{ 
            p: { xs: 3, md: 5 }, 
            borderRadius: 4,
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.2)'
          }}
        >
          {/* Header */}
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Box sx={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              width: 80, 
              height: 80, 
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              mb: 2
            }}>
              <School sx={{ fontSize: 40, color: 'white' }} />
            </Box>
            <Typography variant={isMobile ? "h5" : "h4"} sx={{ fontWeight: 700, mb: 1 }}>
              Welcome Back
            </Typography>
            <TypeWriterEffectComponent text={["EduCenter Academy", "Your Learning Journey Continues"]} />
            <Typography variant="body2" sx={{ color: 'text.secondary', mt: 2 }}>
              Sign in to access your courses and track your progress
            </Typography>
          </Box>

          {/* Login Form */}
          <Stack spacing={3}>
            <FormComponent 
              className="form-wrapper" 
              buttonText="Sign In" 
              buttonFullwidth 
              fields={loginFormFields} 
              formData={formData} 
              setformData={(data) => { setFormData(data); handleForm(data); }} 
            />
            
            <Box sx={{ position: 'relative', textAlign: 'center' }}>
              <Typography variant="body2" sx={{ 
                color: 'text.secondary',
                backgroundColor: 'white',
                px: 2,
                position: 'relative',
                zIndex: 1
              }}>
                or continue with
              </Typography>
              <Box sx={{ 
                position: 'absolute',
                top: '50%',
                left: 0,
                right: 0,
                height: '1px',
                backgroundColor: 'divider',
                zIndex: 0
              }} />
            </Box>

            <Button 
              fullWidth 
              onClick={handleLogin}
              variant="outlined"
              size="large"
              sx={{ 
                borderColor: '#4285F4',
                color: '#4285F4',
                py: 1.5,
                '&:hover': {
                  backgroundColor: '#4285F4',
                  color: 'white',
                  borderColor: '#4285F4'
                }
              }}
            >
              <Google sx={{ mr: 1 }} />
              Continue with Google
            </Button>

            <Box sx={{ textAlign: 'center', mt: 3 }}>
              <Typography variant="body2" color="text.secondary">
                Don't have an account?{' '}
                <Button 
                  variant="text" 
                  onClick={() => router.push('/register')}
                  sx={{ textTransform: 'none', p: 0, minWidth: 'auto', fontWeight: 600 }}
                >
                  Sign up here
                </Button>
              </Typography>
            </Box>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
};

export default AuthenticationPage;
