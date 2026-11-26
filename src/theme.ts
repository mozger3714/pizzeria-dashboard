import { createTheme } from '@mui/material/styles';

// new theme - will replace the one in main.tsx soon
export const theme = createTheme({
  palette: {
    primary: {
      main: '#e53935',
    },
    secondary: {
      main: '#ffb300',
    },
    background: {
      default: '#fff8f0',
    },
  },
  shape: {
    borderRadius: 10,
  },
  typography: {
    fontFamily: 'Lato, Roboto, sans-serif',
    button: {
      textTransform: 'none',
    },
  },
});

export const darkTheme = createTheme({
  palette: {
    mode: 'dark',
  },
});
