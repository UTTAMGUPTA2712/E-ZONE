import { Box, Button, IconButton, List, ListItem, Modal, Stack, TextField, Typography, styled } from '@mui/material';
import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FormComponent, Loader } from 'src/components';
import { useAppDispatch, useAppSelector, useNotification } from 'src/hooks';
import { studentAdmissionFields } from 'src/libs';
import { SaveFile } from 'src/utils';

import './Student.styles.scss';
import { AttachDocument } from 'src/templates';
import { Refresh } from '@mui/icons-material';

const StudentPage = () => {
  const [loading, setLoading] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const showNotification = useNotification();
  const studentData = useAppSelector((state) => state.register.register);
  const getData = async () => {
    setLoading(true);
    setLoading(false);
  };

  useEffect(() => { if (!location?.state?.message) { showNotification('Please choose any options from service List', 'info'); navigate(-1); } }, []);

  return (
    <>
      {loading && <Loader />}
      <Stack>
        <Stack />
        <Stack>
          <Stack direction="row" alignItems="flex-start" justifyContent="space-between">
            <Box sx={{ flex: 1 }}>
              <Typography variant="h4">
                {location?.state?.message}
              </Typography>
            </Box>
            <Box>
              <IconButton onClick={getData}>
                <Refresh titleAccess="Refresh Data" />
              </IconButton>
            </Box>
          </Stack>
          <List>
            {
              studentData?.map((data, index) => (
                <ListItem key={data.uuid}>
                  <Stack direction="row" alignItems="center" justifyContent="space-between">
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="h6">
                        {data?.name}
                      </Typography>
                    </Box>
                    <Box>
                      <Button onClick={() => navigate('/student', { state: { message: data?.name } })}>
                        View
                      </Button>
                    </Box>
                  </Stack>
                </ListItem>
              ))
            }
          </List>
        </Stack>
      </Stack>
    </>
  );
};

export default StudentPage;
