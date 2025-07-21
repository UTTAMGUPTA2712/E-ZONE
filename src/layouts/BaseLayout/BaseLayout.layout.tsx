import { FC, ReactNode } from 'react';
import { Box, Stack } from '@mui/material';

import { Footer, Header } from 'src/templates';

import './BaseLayout.styles.scss';

interface BaseLayoutProps {
  children?: ReactNode;
}

export const BaseLayout: FC<BaseLayoutProps> = ({ children }) => (
  <Box id="target" className="baselayout-container">
    <Header />
    <Stack className="baselayout-outlet">
      {children}
      <Box flex={1} />
      <Footer />
    </Stack>
  </Box>
);
