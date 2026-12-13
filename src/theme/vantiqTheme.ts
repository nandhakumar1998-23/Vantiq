import { createTheme } from '@mui/material/styles';

export const vantiqTheme = createTheme({
  palette: {
    primary: {
      main: '#00A8FF',
      dark: '#0284C7',
      light: '#00E0FF',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#0A1F44',
      dark: '#06132B',
      light: '#16356B',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#F8FAFC',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#0A1F44',
      secondary: '#475569',
    },
    divider: '#E2E8F0',
  },
  typography: {
    fontFamily: '"DM Sans", system-ui, sans-serif',
    h1: { fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif', fontWeight: 700 },
    h2: { fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif', fontWeight: 700 },
    h3: { fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif', fontWeight: 700 },
    h4: { fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif', fontWeight: 600 },
    h5: { fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif', fontWeight: 600 },
    h6: { fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif', fontWeight: 600 },
    button: {
      fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif',
      fontWeight: 600,
      textTransform: 'none',
    },
  },
  shape: {
    borderRadius: 10,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          boxShadow: 'none',
          '&:hover': {
            boxShadow: 'none',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif',
          fontWeight: 600,
          minHeight: 44,
        },
      },
    },
  },
});
