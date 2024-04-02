import ReactDOM from 'react-dom/client';
import theme from 'src/theme/Theme';

import App from 'src/App';
import { ThemeProvider } from '@mui/material';
import { Provider } from 'react-redux';
import { store } from 'src/store';
import persistStore from 'redux-persist/es/persistStore';
import { PersistGate } from 'redux-persist/es/integration/react';
import { HelmetProvider } from 'react-helmet-async';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement,
);

const persistor = persistStore(store);

root.render(
  <HelmetProvider>
    <ThemeProvider theme={theme}>
      <Provider store={store}>
        <PersistGate persistor={persistor}>
          <App />
        </PersistGate>
      </Provider>
    </ThemeProvider>
  </HelmetProvider>,
);
