import React from 'react';
import { Box, useTheme } from '@mui/material';
import Logo from '@components/logo';
function LogoHeader() {
  const theme = useTheme();
  return (
    <Box 
      sx={{ 
        px: 2, 
        py: 4, 
        textAlign: 'center', 
        border: 'none', 
        backgroundColor: theme.palette.background.paper 
      }}
    >
      <Box sx={{ width: 200, height: 30, mx: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Logo sx={{ width:400, height: 300 }} />
      </Box>
      {/* Slogan sous le logo */}
      <Box sx={{ mt: 1 }}>
    
      </Box>
    </Box>
  );
}

export default LogoHeader;

