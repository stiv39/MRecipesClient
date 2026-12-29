import createTheme from '@mui/material/styles/createTheme'

// Colours and fonts match the ones in main.css
export const theme = createTheme({
  palette: {
    primary: { main: '#12392b', light: '#e9f1ea', dark: '#0c2a1f' },
    secondary: { main: '#f7b538' },
    error: { main: '#c2321a' },
    background: { default: '#fbfcfa', paper: '#ffffff' },
    text: { primary: '#14241d', secondary: '#52615a' },
  },
  typography: {
    fontFamily: "'Figtree Variable', system-ui, sans-serif",
    fontSize: 15,
    button: { textTransform: 'none', fontWeight: 600 },
  },
  shape: { borderRadius: 10 },
})
