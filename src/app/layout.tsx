'use client';

import { ThemeProvider } from '@mui/material';
import { Provider } from 'react-redux';
import { store } from 'src/store';
import persistStore from 'redux-persist/es/persistStore';
import { PersistGate } from 'redux-persist/es/integration/react';
import { HelmetProvider } from 'react-helmet-async';
import { SnackbarProvider } from 'notistack';
import { CssBaseline } from '@mui/material';

import theme from 'src/theme/Theme';
import { StyledMaterialDesignContent } from 'src/hooks';

import 'src/global.styles.scss';
import { BaseLayout } from 'src/layouts';

const persistor = persistStore(store);

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <title>Academy</title>
        <meta name="description" content="Web site created using Next.js" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>
        <HelmetProvider>
          <ThemeProvider theme={theme}>
            <Provider store={store}>
              <PersistGate persistor={persistor}>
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
                  <BaseLayout>
                    {children}
                  </BaseLayout>
                </SnackbarProvider>
              </PersistGate>
            </Provider>
          </ThemeProvider>
        </HelmetProvider>
      </body>
    </html>
  );
}