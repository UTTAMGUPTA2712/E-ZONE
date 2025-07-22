import { Box, Button, Stack, Typography, Tab, Tabs } from '@mui/material';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { FormComponent, Loader, AttachDocument } from 'src/components';
import { useAppDispatch, useNotification } from 'src/hooks';
import { studentAdmissionFields, loginFormFields, forgotPasswordFields } from 'src/libs';
import { SignUp, ForgotPassword } from 'src/store';
import { indiaStates } from 'src/libs/india';
import { SubmitApplication } from 'src/store/application';
import { compressImage, generateFileName, SaveFile } from 'src/utils';

import './Register.styles.scss';

const RegisterPage = () => {
  const [loading, setLoading] = useState(false);
  const [tabValue, setTabValue] = useState(0);
  const signUpFormRef = useRef<FormHandle | null>(null);
  const applicationFormRef = useRef<FormHandle | null>(null);
  const forgotPasswordFormRef = useRef<FormHandle | null>(null);
  const [signUpForm, setSignUpForm] = useState({});
  const [applicationForm, setApplicationForm] = useState({});
  const [forgotPasswordForm, setForgotPasswordForm] = useState({});
  const [attachedPhotos, setAttachedPhotos] = useState<File[]>([]);
  const showNotification = useNotification();
  const dispatch = useAppDispatch();
  const router = useRouter();

  // Update state options in application fields
  const updatedApplicationFields = studentAdmissionFields.map(field => {
    if (field.name === 'state') {
      return {
        ...field,
        option: indiaStates.map(state => ({ value: state.value, label: state.label }))
      };
    }
    return field;
  });

  const handleSignUp = async (formdata: any) => {
    try {
      setLoading(true);
      // Validate password confirmation
      if (formdata.password !== formdata.confirmPassword) {
        throw new Error('Passwords do not match!');
      }
      
      const result = await dispatch(SignUp(formdata));
      if (SignUp.rejected.match(result)) {
        throw new Error(result.payload as string);
      }
      signUpFormRef.current?.resetForm();
      setSignUpForm({});
      showNotification('Account created successfully! Please login to continue.', 'success');
      router.push('/login');
    } catch (error: any) {
      showNotification(error?.message as string, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleApplicationSubmit = async (formdata: any) => {
    try {
      setLoading(true);
      
      if (attachedPhotos.length === 0) {
        throw new Error('Please upload a photo');
      }

      // Compress and upload photo
      const photo = attachedPhotos[0];
      const compressedImage = await compressImage(photo);
      const fileName = generateFileName(photo.name, formdata.email);
      
      // Convert buffer to File for upload
      const compressedFile = new File([compressedImage], fileName, { type: 'image/jpeg' });
      await SaveFile(`applications/${fileName}`, compressedFile);

      const applicationData = {
        ...formdata,
        photo: `applications/${fileName}`
      };

      const result = await dispatch(SubmitApplication(applicationData));
      if (SubmitApplication.rejected.match(result)) {
        throw new Error(result.payload as string);
      }
      applicationFormRef.current?.resetForm();
      setApplicationForm({});
      setAttachedPhotos([]);
      showNotification('Application submitted successfully! You will receive an email notification once reviewed.', 'success');
    } catch (error: any) {
      showNotification(error?.message as string, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (formdata: any) => {
    try {
      setLoading(true);
      const result = await dispatch(ForgotPassword(formdata));
      if (ForgotPassword.rejected.match(result)) {
        throw new Error(result.payload as string);
      }
      forgotPasswordFormRef.current?.resetForm();
      setForgotPasswordForm({});
      showNotification('New password sent to your email!', 'success');
    } catch (error: any) {
      showNotification(error?.message as string, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {loading && <Loader />}
      <Box sx={{
        minHeight: '100vh',
        pt: { xs: 10, md: 12 },
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        py: 4
      }}>
        <Stack sx={{
          p: 4,
          bgcolor: 'white',
          borderRadius: 2,
          boxShadow: 3,
          width: '100%',
          maxWidth: { xs: '95%', sm: '600px', md: '800px' },
          mx: 2
        }}>
          <Typography textAlign="center" variant="h4" color="primary" gutterBottom sx={{ mb: 3 }}>
            Join EduCenter Academy
          </Typography>
          
          <Tabs 
            value={tabValue} 
            onChange={(e, newValue) => setTabValue(newValue)} 
            centered
            sx={{ mb: 3 }}
          >
            <Tab label="Create Account" />
            <Tab label="Student Application" />
            <Tab label="Forgot Password" />
          </Tabs>

          {/* Sign Up Tab */}
          {tabValue === 0 && (
            <Stack spacing={3} alignItems="center">
              <Typography textAlign="center" variant="body1" color="text.secondary">
                Create your account to get started
              </Typography>
              <FormComponent
                className="form-wrapper"
                sx={{ width: '100%', maxWidth: '400px' }}
                fields={[
                  {
                    type: 'text',
                    name: 'name',
                    label: 'Full Name',
                    validation: { required: 'Name is required' }
                  },
                  ...loginFormFields,
                  {
                    type: 'password',
                    name: 'confirmPassword',
                    label: 'Confirm Password',
                    validation: { required: 'Please confirm your password' }
                  }
                ]}
                formData={signUpForm}
                setformData={(data) => { setSignUpForm(data); handleSignUp(data); }}
                ref={signUpFormRef}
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
          )}

          {/* Student Application Tab */}
          {tabValue === 1 && (
            <Stack spacing={3}>
              <Typography textAlign="center" variant="body1" color="text.secondary">
                Apply to become a student at EduCenter Academy
              </Typography>
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 300px' }, gap: 3 }}>
                <FormComponent
                  className="form-wrapper"
                  sx={{ width: '100%' }}
                  fields={updatedApplicationFields.filter(field => field.name !== 'photo')}
                  formData={applicationForm}
                  setformData={setApplicationForm}
                  ref={applicationFormRef}
                  showButton={false}
                />
                <Box>
                  <Typography variant="subtitle1" gutterBottom>
                    Upload Photo *
                  </Typography>
                  <AttachDocument
                    maxImages={1}
                    design="card"
                    cardShape="square"
                    removable
                    attachDocument={attachedPhotos}
                    setAttachDocument={setAttachedPhotos}
                  />
                </Box>
              </Box>
              <Button
                variant="contained"
                fullWidth
                onClick={() => {
                  const formData = applicationFormRef.current?.submitForm();
                  if (formData) handleApplicationSubmit(formData);
                }}
                disabled={loading}
                sx={{ maxWidth: '400px', mx: 'auto' }}
              >
                Submit Application
              </Button>
            </Stack>
          )}

          {/* Forgot Password Tab */}
          {tabValue === 2 && (
            <Stack spacing={3} alignItems="center">
              <Typography textAlign="center" variant="body1" color="text.secondary">
                Enter your email to receive a new password
              </Typography>
              <FormComponent
                className="form-wrapper"
                sx={{ width: '100%', maxWidth: '400px' }}
                fields={forgotPasswordFields}
                formData={forgotPasswordForm}
                setformData={(data) => { setForgotPasswordForm(data); handleForgotPassword(data); }}
                ref={forgotPasswordFormRef}
                buttonText="Reset Password"
                buttonFullwidth
              />
              <Typography variant="body2" color="text.secondary" textAlign="center">
                Remember your password?{' '}
                <Button
                  variant="text"
                  onClick={() => router.push('/login')}
                  sx={{ textTransform: 'none', p: 0, minWidth: 'auto' }}
                >
                  Sign in here
                </Button>
              </Typography>
            </Stack>
          )}
        </Stack>
      </Box>
    </>
  );
};

export default RegisterPage;
