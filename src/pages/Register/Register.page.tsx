import { Box, Button, Stack, TextField, Typography, styled } from '@mui/material';
import { useEffect, useRef, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { FormComponent, Loader } from 'src/components';
import { useAppDispatch, useNotification } from 'src/hooks';
import { studentAdmissionFields } from 'src/libs';
import { SaveFile } from 'src/utils';

import './Register.styles.scss';
import { AttachDocument } from 'src/templates';
import { AddRegister } from 'src/store';

const RegisterPage = () => {
  const [loading, setLoading] = useState(false);
  const formRef = useRef<FormHandle | null>(null);
  const [userImage, setUserImage] = useState<File[]>([]);
  const [form, setform] = useState({});
  const showNotification = useNotification();
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const id = searchParams.get('id');
  const message = searchParams.get('message');

  const handleForm = async (formdata: any) => {
    try {
      setLoading(true);
      const image = userImage?.[0];
      if (!image) throw new Error('Please select an image!');
      const path = `${Date.now()}-${image?.name}`;
      try {
        await SaveFile(path, image);
      } catch (error) {
        throw new Error('Failed to upload image!');
      }

      const data = {
        ...formdata,
        formType: id,
        image: path
      };
      console.log('data: ', data);
      await dispatch(AddRegister(data));
      const ddddd = await formRef.current?.resetForm();
      console.log('ddddd: ', ddddd);
      setLoading(false);
      setform({});
      setUserImage([]);
      return showNotification('Data added successfully!', 'success');
    } catch (error: any) {
      setLoading(false);
      return showNotification(error?.message as string, 'error');
    }
  };

  useEffect(() => { 
    if (!message) { 
      showNotification('Please choose any options from service List', 'info'); 
      router.back(); 
    } 
  }, [message, router, showNotification]);

  return (
    <>
      {loading && <Loader />}
      <Stack sx={{ p: 3, m: 3, gap: 3, mr: 'auto', ml: 'auto', border: '1px solid black', borderRadius: '4px', boxSizing: 'border-box', width: '100%', maxWidth: '1000px' }} alignItems="center" justifyContent="center">
        <Typography textAlign="center" variant="h5">
          Registration for
          {' '}
          {message}
        </Typography>
        <Stack direction="row" sx={{ width: '100%' }}>
          <AttachDocument sx={{ width: '200px !important' }} maxImages={1} design="card" cardShape="square" removable attachDocument={userImage} setAttachDocument={setUserImage} />
          <FormComponent className="form-wrapper" sx={{ flex: 1 }} fields={studentAdmissionFields} formData={form} setformData={(data) => { setform(data); handleForm(data); }} ref={formRef} />
        </Stack>
      </Stack>
    </>
  );
};

export default RegisterPage;
