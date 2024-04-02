import { Box, Button, Stack, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { services } from 'src/libs';
import { ServiceCard } from 'src/templates';

const HomePage = () => {
  const navigate = useNavigate();
  return (
    <Box>
      <Typography variant="h6">Welcome to the Home Page</Typography>
      <Stack id="sevrices">
        <Typography variant="h6">Services we deal in Page</Typography>
        <Stack justifyContent="center" width="100%" flexWrap="wrap" direction="row" gap={1}>
          {
            services.map((service) => (
              <ServiceCard {...service} />
            ))
          }
        </Stack>
      </Stack>
      <Stack id="aboutus">
        <Typography variant="h6">About Us</Typography>
      </Stack>
    </Box>
  );
};

export default HomePage;
