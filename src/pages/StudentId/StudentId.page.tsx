import { Avatar, Box, Button, Chip, Divider, FormControl, FormHelperText, IconButton, InputAdornment, List, ListItem, ListItemAvatar, ListItemButton, ListItemIcon, ListItemText, ListSubheader, Menu, MenuItem, Modal, OutlinedInput, Stack, TextField, Typography, styled } from '@mui/material';
import { useEffect, useRef, useState } from 'react';
import { Navigate, useLocation, useNavigate, useParams } from 'react-router-dom';
import { FormComponent, ImageRenderer, Loader } from 'src/components';
import { useAppDispatch, useAppSelector, useNotification } from 'src/hooks';
import { studentAdmissionFields } from 'src/libs';
import { GetFile, SaveFile } from 'src/utils';

import './StudentId.styles.scss';
import { AttachDocument } from 'src/templates';
import { Email, HolidayVillage, Home, LocationCity, PersonPinCircle, Phone, Refresh, Search, Visibility } from '@mui/icons-material';
import { GetRegister } from 'src/store';

const StudentIdPage = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const studentData = useAppSelector((state) => state.register.register).find((student) => student.uuid === id);
  const [imageUrl, setImageUrl] = useState<string>();
  const showNotification = useNotification();
  useEffect(() => {
    const fetchImage = async () => {
      if (studentData?.image) {
        const imageData = await GetFile(studentData?.image);
        setImageUrl(imageData);
      }
    };
    fetchImage();
  }, [studentData?.image]);

  if (!studentData) {
    showNotification('Student not found! Try refreshing the Student List', 'error');
    return <Navigate to="/admin" />;
  }

  return (
    <Box className="studentid-page-container" sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', p: 4 }}>
      <Box>
        <Avatar alt={studentData?.name} src={imageUrl} sx={{ width: '50%', aspectRatio: '1/1', height: 'auto', mx: 'auto', border: '2px double #424242' }}>
          {studentData?.name[0]?.toUpperCase()}
        </Avatar>
      </Box>
      <Box>
        <Typography variant="h3" gutterBottom sx={{ textTransform: 'capitalize' }}>
          {studentData?.name}
          {' '}
          <Chip color="primary" label={studentData?.uuid} />
        </Typography>
        <Stack direction="row" justifyContent="space-between">
          <Typography variant="body1" gutterBottom>
            Registration date :
            {' '}
            {studentData?.createdAt}
          </Typography>
          <Typography variant="body1" gutterBottom>
            Date of birth :
            {' '}
            {studentData?.dob}
          </Typography>
        </Stack>
      </Box>
      <Box>
        <List sx={{ width: '100%' }}>
          <ListSubheader>Contact Details</ListSubheader>
          <ListItem>
            <ListItemAvatar>
              <Avatar>
                <Email />
              </Avatar>
            </ListItemAvatar>
            <ListItemText primary={studentData?.email} secondary="Email" />
          </ListItem>
          <ListItem>
            <ListItemAvatar>
              <Avatar>
                <Phone />
              </Avatar>
            </ListItemAvatar>
            <ListItemText primary={studentData?.phone} secondary="Phone Number" />
          </ListItem>
          <ListSubheader>Residential Details</ListSubheader>
          <ListItem>
            <ListItemAvatar>
              <Avatar>
                <LocationCity />
              </Avatar>
            </ListItemAvatar>
            <ListItemText primary={studentData?.state} secondary="State" />
          </ListItem>
          <ListItem>
            <ListItemAvatar>
              <Avatar>
                <HolidayVillage />
              </Avatar>
            </ListItemAvatar>
            <ListItemText primary={studentData?.district} secondary="District" />
          </ListItem>
          <ListItem>
            <ListItemAvatar>
              <Avatar>
                <PersonPinCircle />
              </Avatar>
            </ListItemAvatar>
            <ListItemText primary={studentData?.pincode} secondary="Pincode" />
          </ListItem>
          <ListItem>
            <ListItemAvatar>
              <Avatar>
                <Home />
              </Avatar>
            </ListItemAvatar>
            <ListItemText primary={studentData?.address} secondary="Address" />
          </ListItem>
        </List>
      </Box>
      <Box sx={{ bgcolor: 'black' }} />
    </Box>
  );
};

export default StudentIdPage;
