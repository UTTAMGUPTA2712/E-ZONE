import { Box, Button } from '@mui/material';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Carousal, TypeWriterEffectComponent } from 'src/components';
import { services } from 'src/libs';
import { downloadPdf } from 'src/libs/helper';
import { ServiceCard } from 'src/templates';

import './Home.styles.scss';

import studentOne from 'src/assets/images/studentOne.png';
import studentTwo from 'src/assets/images/studentTwo.png';
import studentThree from 'src/assets/images/studentThree.png';

const HomePage = () => {
  const navigate = useNavigate();
  const carousalList = [
    <Box className="student-image-container">
      <Box className="student-image" sx={{ backgroundImage: `url('${studentOne}')` }} />
    </Box>,
    <Box className="student-image-container">
      <Box className="student-image" sx={{ backgroundImage: `url('${studentTwo}')` }} />
    </Box>,
    <Box className="student-image-container">
      <Box className="student-image" sx={{ backgroundImage: `url('${studentThree}')` }} />
    </Box>
  ];

  const imageCarousalList = [
    'https://letsenhance.io/static/73136da51c245e80edc6ccfe44888a99/1015f/MainBefore.jpg',
    'https://cdn.pixabay.com/photo/2016/05/05/02/37/sunset-1373171_1280.jpg',
    'https://images.ctfassets.net/hrltx12pl8hq/28ECAQiPJZ78hxatLTa7Ts/2f695d869736ae3b0de3e56ceaca3958/free-nature-images.jpg?fit=fill&w=1200&h=630'
  ];

  return (
    <Box>
      {/* <Typography variant="h6">Welcome to the Home Page</Typography>
      <Stack direction="row" gap={2} height="100">
        ad
      </Stack> */}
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
      <Box sx={{ height: '100vh' }}>
        <Carousal
          carousalList={carousalList}
          autoPlay
          hideDots
          hideNavigationButton
          customPanel
        />
      </Box>
    </Box>
  );
};

export default HomePage;
