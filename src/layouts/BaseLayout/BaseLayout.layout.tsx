import { FC, ReactNode } from 'react';
import { Box } from '@mui/material';
import { Footer, Header } from 'src/templates';
import './BaseLayout.styles.scss';

interface BaseLayoutProps {
  children?: ReactNode;
}

export const BaseLayout: FC<BaseLayoutProps> = ({ children }) => (
  <Box id="target" className="baselayout-container" sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
    <Header />
    <Box
      sx={{
        flex: 1,
        width: '100%',
        pt: { xs: '56px', sm: '64px', md: '70px' },
        display: 'flex',
        flexDirection: 'column',
      }}
      className="baselayout-outlet"
    >
      {children}
    </Box>
    <Footer />
  </Box>
);
