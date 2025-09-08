import React, { createContext, useMemo, useState, useEffect, ReactNode } from 'react';
import { ThemeProvider as MuiThemeProvider, createTheme, CssBaseline, PaletteMode } from '@mui/material';
import { PRIMARY, LIGHT_MODE, DARK_MODE } from '@constants/customer_colors';

interface CustomerThemeContextType {
  toggleTheme: () => void;
  mode: PaletteMode;
  setUserMode: (mode: PaletteMode | null) => void;
}
export const CustomerThemeContext = createContext<CustomerThemeContextType>({
  toggleTheme: () => {},
  mode: 'light',
  setUserMode: () => {},
});

const getThemeByTime = (): PaletteMode => {
  const hour = new Date().getHours();
  return hour >= 19 || hour < 8 ? 'dark' : 'light';
};

const CustomerThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [userMode, setUserMode] = useState<PaletteMode | null>(null);
  const [mode, setMode] = useState<PaletteMode>(userMode ?? getThemeByTime());

  useEffect(() => {
    if (userMode) {
      setMode(userMode);
      return;
    }
    setMode(getThemeByTime());
    const interval = setInterval(() => {
      if (!userMode) setMode(getThemeByTime());
    }, 60 * 1000);
    return () => clearInterval(interval);
  }, [userMode]);

  const toggleTheme = () => {
    setUserMode((prev) => {
      const next = prev === "light" ? "dark" : "light";
      setMode(next);
      return next;
    });
  };

  const colors = mode === 'light' ? LIGHT_MODE : DARK_MODE;
  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          primary: {
            main: PRIMARY,
            contrastText: '#fff',
          },
          background: {
            default: colors.MAIN_PAGE_BG,
            paper: colors.SURFACE,
          },
          text: {
            primary: colors.TEXT_PRIMARY,
            secondary: colors.TEXT_SECONDARY,
          },
        },
        typography: {
          fontFamily: 'Inter, sans-serif',
        },
        components: {
          MuiAppBar: {
            styleOverrides: {
              root: {
                backgroundColor: colors.HEADER_BG,
              },
            },
          },
          MuiButton: {
            styleOverrides: {
              root: {
                textTransform: 'none',
                borderRadius: 8,
                fontWeight: 600,
              },
            },
          },
        },
      }),
    [mode, colors]
  );
  return (
    <CustomerThemeContext.Provider value={{ toggleTheme, mode, setUserMode }}>
      <MuiThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </CustomerThemeContext.Provider>
  );
};
export default CustomerThemeProvider