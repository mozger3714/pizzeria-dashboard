import 'core-js/stable';
import 'regenerator-runtime/runtime';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SnackbarProvider } from 'notistack';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'react-toastify/dist/ReactToastify.css';
// we need locales for italian dates
import 'moment/min/moment-with-locales';
import './styles/global.css';
import './styles/buttons.css';
import './styles/tables.css';
import App from './App';
import { store } from './store';

const theme = createTheme({
  palette: {
    primary: { main: '#d32f2f' },
    secondary: { main: '#388e3c' },
  },
  typography: {
    fontFamily: 'Montserrat, sans-serif',
  },
});

const queryClient = new QueryClient();

console.log('App starting...', React.version);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <SnackbarProvider maxSnack={5}>
            <App />
          </SnackbarProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </Provider>
  </React.StrictMode>
);
