import { createBrowserRouter, RouterProvider, } from 'react-router-dom';
import { CssBaseline } from '@mui/material';

import { routes } from 'src/routes';
import { SnackbarProvider } from 'notistack';

import { StyledMaterialDesignContent, useAppSelector } from 'src/hooks';

import './global.styles.scss';

function App() {
  const user = useAppSelector((state) => state.auth.user);
  const content = createBrowserRouter(routes(user));

  return (
    <SnackbarProvider
      maxSnack={3}
      hideIconVariant
      Components={{
        success: StyledMaterialDesignContent,
        error: StyledMaterialDesignContent,
        info: StyledMaterialDesignContent,
        warning: StyledMaterialDesignContent
      }}
    >
      <CssBaseline />
      <RouterProvider router={content} />
    </SnackbarProvider>
  );
}

export default App;
