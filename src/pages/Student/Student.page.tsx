import { Avatar, Box, Button, Divider, FormControl, FormHelperText, IconButton, InputAdornment, List, ListItem, ListItemAvatar, ListItemButton, ListItemText, Menu, MenuItem, Modal, OutlinedInput, Stack, TextField, Typography, styled } from '@mui/material';
import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FormComponent, ImageRenderer, Loader } from 'src/components';
import { useAppDispatch, useAppSelector, useNotification } from 'src/hooks';
import { studentAdmissionFields } from 'src/libs';
import { GetFile, SaveFile } from 'src/utils';

import './Student.styles.scss';
import { AttachDocument } from 'src/templates';
import { Refresh, Search, Visibility } from '@mui/icons-material';
import { GetRegister } from 'src/store';

const StudentPage = () => {
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const courses = useAppSelector((state) => state.courses.courses);
  const [id, setId] = useState('');
  const navigate = useNavigate();
  const studentData = useAppSelector((state) => state.register.register);
  console.log('studentData: ', studentData);
  const dispatch = useAppDispatch();
  const getData = async () => {
    setLoading(true);
    dispatch(GetRegister());
    setLoading(false);
  };

  return (
    <>
      {loading && <Loader />}
      <Stack direction="row" maxHeight="100%">
        <List sx={{ width: '256px', maxHeight: '100%', overflow: 'auto' }}>
          <ListItemButton selected={id === ''} onClick={() => setId('')}>
            All Students
          </ListItemButton>
          {
              courses.map((course) => (
                <ListItemButton selected={id === course.uuid} key={course.uuid} onClick={() => setId(course.uuid)}>
                  {course.name}
                </ListItemButton>
              ))
            }
        </List>
        <Stack sx={{ width: 'calc(100% - 256px)', p: 3, gap: 2 }}>
          <Stack direction="row" alignItems="flex-end" justifyContent="space-between">
            <Box>
              <TextField
                label="Search Student"
                id="filled-start-adornment"
                sx={{ m: 1, width: '25ch' }}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  endAdornment: <InputAdornment position="end"><Search /></InputAdornment>,
                }}
                variant="outlined"
              />
            </Box>
            <Box>
              <IconButton onClick={getData}>
                <Refresh titleAccess="Refresh Data" />
              </IconButton>
            </Box>
          </Stack>
          <List>
            <Divider />
            {
              studentData?.map((student, index) => {
                if (id && student.formType !== id) return null;
                if (searchQuery && !student.name.toLowerCase().includes(searchQuery.toLowerCase())) return null;
                return (
                  <>
                    <ListItem
                      key={student.uuid}
                      alignItems="flex-start"
                      secondaryAction={(
                        <IconButton aria-label={`View ${student.name}`} title={`View ${student.name}`} onClick={() => navigate(`/student/${student.uuid}`)}>
                          <Visibility />
                        </IconButton>
                      )}
                    >
                      <ListItemAvatar>
                        <ImageRenderer alt={student.name} src={student.image} />
                      </ListItemAvatar>
                      <ListItemText
                        primary={student?.name}
                        secondary={(
                          <Stack justifyContent="space-between">
                            <Box>
                              <Typography variant="h5">Phone No. :</Typography>
                              {' '}
                              <Typography variant="body2">{student?.phone}</Typography>
                            </Box>
                            <Box>
                              <Typography variant="h5">Registration date :</Typography>
                              {' '}
                              <Typography variant="body2">{student?.createdAt}</Typography>
                            </Box>
                          </Stack>
                      )}
                      />
                    </ListItem>
                    <Divider />
                  </>
              );
              })
            }
          </List>
        </Stack>
      </Stack>
    </>
  );
};

export default StudentPage;
