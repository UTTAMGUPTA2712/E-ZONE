import { Box, Button, Stack, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { services } from 'src/libs';
import { ServiceCard } from 'src/templates';

const HomePage = () => {
  const navigate = useNavigate();
  return (
    <Box>
      <Typography variant="h6">Welcome to the Home Page</Typography>
      <Stack direction="row" gap={2} height="100">
        ad
      </Stack>
      {/* <Stack id="sevrices">
        <Typography variant="h6">Services we deal in Page</Typography>
        <Stack justifyContent="center" width="100%" flexWrap="wrap" direction="row" gap={1}>
          {
            services.map((service) => (
              <ServiceCard {...service} />
            ))
          }
        </Stack>
      </Stack> */}
    </Box>
  );
};

export default HomePage;
