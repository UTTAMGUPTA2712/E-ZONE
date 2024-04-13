import { Avatar, Box, Button, Divider, FormControl, FormHelperText, IconButton, InputAdornment, List, ListItem, ListItemAvatar, ListItemButton, ListItemIcon, ListItemText, Menu, MenuItem, Modal, OutlinedInput, Stack, TextField, Typography, styled } from '@mui/material';
import { useEffect, useRef, useState } from 'react';
import { Navigate, useLocation, useNavigate, useParams } from 'react-router-dom';
import { FormComponent, ImageRenderer, Loader } from 'src/components';
import { useAppDispatch, useAppSelector, useNotification } from 'src/hooks';
import { studentAdmissionFields } from 'src/libs';
import { GetFile, SaveFile } from 'src/utils';

import './StudentId.styles.scss';
import { AttachDocument } from 'src/templates';
import { Refresh, Search, Visibility } from '@mui/icons-material';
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
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', p: 4 }}>
      <Avatar alt={studentData?.name} src={imageUrl} sx={{ width: 100, height: 100, mb: 2 }}>
        {studentData?.name[0]?.toUpperCase()}
      </Avatar>
      <Typography variant="h5" gutterBottom>
        {studentData?.name}
      </Typography>
      <Divider />
      <List dense>
        <ListItem>
          <ListItemIcon>
            <Typography variant="body2">Email</Typography>
          </ListItemIcon>
          <ListItemText primary={studentData?.email} />
        </ListItem>
        <ListItem>
          <ListItemIcon>
            <Typography variant="body2">Phone</Typography>
          </ListItemIcon>
          <ListItemText primary={studentData?.phone} />
        </ListItem>
        <ListItem>
          <ListItemIcon>
            <Typography variant="body2">State</Typography>
          </ListItemIcon>
          <ListItemText primary={studentData?.state} />
        </ListItem>
        <ListItem>
          <ListItemIcon>
            <Typography variant="body2">Qualification</Typography>
          </ListItemIcon>
          <ListItemText primary={studentData?.qualification} />
        </ListItem>
      </List>
    </Box>
  );
};

export default StudentIdPage;
