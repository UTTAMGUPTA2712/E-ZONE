import { useEffect } from 'react';
import NProgress from 'nprogress';
// import { Box, CircularProgress } from '@mui/material';

import './Loader.styles.scss';
import { Box } from '@mui/material';

interface LoaderProps {
  type?: 'fullpage-loader' | 'normal-loader'
}

export function Loader(porps: LoaderProps) {
  const { type = 'fullpage-loader' } = porps;
  useEffect(() => {
    NProgress.start();

    return () => {
      NProgress.done();
    };
  }, []);
  return (
    <Box className={type}>
      <div className="loader">
        <svg viewBox="0 0 80 80">
          <circle r="32" cy="40" cx="40" id="test" />
        </svg>
      </div>

      <div className="loader triangle">
        <svg viewBox="0 0 86 80">
          <polygon points="43 8 79 72 7 72" />
        </svg>
      </div>

      <div className="loader">
        <svg viewBox="0 0 80 80">
          <rect height="64" width="64" y="8" x="8" />
        </svg>
      </div>
    </Box>
  );
}
