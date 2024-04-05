import { Box, Button, Stack, TextField, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FormComponent } from 'src/components';
import { useNotification } from 'src/hooks';
import { database, studentAdmissionFields } from 'src/libs';
import { SaveFile, SetDocument } from 'src/utils';

import './Register.styles.scss';

const RegisterPage = () => {
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState<File | undefined>(undefined);
  const [form, setform] = useState({});
  const showNotification = useNotification();
  const location = useLocation();
  const navigate = useNavigate();
  const handleImageChange = async (e: any) => {
    const selected = e.target.files[0];
    const MAX_SIZE = 200000;

    if (selected && selected.size > MAX_SIZE) {
      showNotification('File is too big! Please select an image less than 200KB', 'info');
      setImage(undefined);
    } else if (selected) {
      setImage(selected);
    }
  };

  const handleForm = async (formdata: any) => {
    try {
      setLoading(true);
      if (!image) throw new Error('Please select an image!');
      const path = `${Date.now()}-${image.name}`;
      try {
        await SaveFile(path, image);
      } catch (error) {
        throw new Error('Failed to upload image!');
      }

      const data = {
        ...formdata,
        formType: location?.state?.id,
        image: path
      };

      const { error } = await SetDocument(database.register as IndexDbKeysType, data);

      if (error) {
        throw new Error('Failed to add data!');
      }
      setLoading(false);
      return showNotification('Data added successfully!', 'success');
    } catch (error: any) {
      setLoading(false);
      return showNotification(error?.message as string, 'error');
    }
  };

  useEffect(() => { if (!location?.state?.message) { showNotification('Please choose any options from service List', 'info'); navigate(-1); } }, []);

  return (
    <Box>
      <Typography variant="h5">{location?.state?.message}</Typography>
      <input type="file" onChange={handleImageChange} />
      <FormComponent className="form-wrapper" sx={{ maxWidth: '400px', margin: '30px', }} fields={studentAdmissionFields} formData={form} setformData={(data) => { setform(data); handleForm(data); }} />
    </Box>
  );
};

export default RegisterPage;
