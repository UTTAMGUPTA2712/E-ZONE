import { FC, ReactNode } from 'react';
import { Box, Stack } from '@mui/material';
import { Outlet } from 'react-router-dom';

import { Footer, Header } from 'src/templates';

import './BaseLayout.styles.scss';

interface BaseLayoutProps {
  children?: ReactNode;
}

export const BaseLayout: FC<BaseLayoutProps> = () => (
  <Box id="target" className="baselayout-container">
    <Header />
    <Stack className="baselayout-outlet">
      <Outlet />
      <Box flex={1} />
      <Footer />
    </Stack>
  </Box>
);
