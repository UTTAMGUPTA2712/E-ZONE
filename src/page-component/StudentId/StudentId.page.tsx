import { Avatar, Box, Button, Chip, Divider, FormControl, FormHelperText, IconButton, InputAdornment, List, ListItem, ListItemAvatar, ListItemButton, ListItemIcon, ListItemText, ListSubheader, Stack, TextField, Typography, styled } from '@mui/material';
import { useEffect, useRef, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { CertificateComponent, Modal } from 'src/components';
import { useAppDispatch, useAppSelector, useNotification } from 'src/hooks';
import { studentAdmissionFields } from 'src/libs';
import { GetFile, SaveFile } from 'src/utils';

import './StudentId.styles.scss';
import { AttachDocument } from 'src/templates';
import { Email, HolidayVillage, Home, LocationCity, PersonPinCircle, Phone, Refresh, Search, Visibility } from '@mui/icons-material';
import { GetRegister } from 'src/store';
import { downloadPdf } from 'src/libs/helper';

const StudentIdPage = () => {
  const params = useParams();
  const id = typeof params === 'object' && params !== null && 'id' in params ? (params as Record<string, string>).id : undefined;
  const router = useRouter();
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
    router.push('/admin');
    return null;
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
      <Box sx={{ p: 2 }}>
        <ListItem>
          <ListItemAvatar>
            <Avatar>
              <Refresh />
            </Avatar>
          </ListItemAvatar>
          <ListItemText primary="Refresh" secondary="Click to refresh the page" />
        </ListItem>
        <Button
          variant="contained"
          color="primary"
          startIcon={<Visibility />}
          onClick={() => {
            const element = document.getElementById('studentid-page-container');
            if (element) {
              downloadPdf('student-id.pdf', element);
            }
          }}
        >
          Download ID Card
        </Button>
        <ListItem>
          <ListItemText>
            description
          </ListItemText>
          <ListItemButton>
            <Modal title="Certificate" onConfirm={() => downloadPdf(`${studentData?.name[0]}-certificate.pdf`, document.getElementById(`#${studentData?.name[0]}-certificate`) as HTMLElement)}>
              <Box id={`#${studentData?.name[0]}-certificate`}>
                <CertificateComponent student={studentData} />
              </Box>
            </Modal>
          </ListItemButton>
        </ListItem>
      </Box>
    </Box>
  );
};

export default StudentIdPage;
