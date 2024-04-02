import { createTheme, responsiveFontSizes } from '@mui/material';

const theme = createTheme({
    palette: {
        primary: {
            main: '#01579B'
        },
        text: {
          primary: '#424242'
        },
        error: {
          main: '#E53935'
        }
    },
    typography: {
        fontFamily: [
            'Open Sans',
            'sans-serif'
        ].join(','),
    },
    components: {
        MuiButton: {
          styleOverrides: {
            root: {
                height: '36px',
                boxShadow: 'none',
                '&:hover': {
                  boxShadow: 'none',
                }
            }
          }
        },
        MuiTextField: {
            defaultProps: {
              InputProps: {
                style: { fontSize: '14px' },
              },
              InputLabelProps: {
                style: {
                    fontSize: '14px'
                }
              }
            },
        },
        MuiTooltip: {
          styleOverrides: {
            tooltip: {
              fontSize: '12px'
            }
          }
        }
    },
});

export default responsiveFontSizes(theme);
