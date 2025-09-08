import React from "react";
import { Box, useTheme } from '@mui/material';
import { Outlet } from 'react-router-dom';
import { mainContentStyles } from './styles';
import CustomerNavbar from './sub_components/customer_navbar';
import CustomerDrawer from './sub_components/customer_drawer'

interface CustomerLayoutProps {
  sidebarOpen: boolean;
  onSidebarToggle: () => void;
}

const CustomerLayout = ({ sidebarOpen, onSidebarToggle }: CustomerLayoutProps) => {
  const theme = useTheme();

  return (
    <Box sx={{ display: 'flex', bgcolor: theme.palette.background.default, minHeight: '100vh' }}>
      <CustomerDrawer sidebarOpen={sidebarOpen} />
      <Box 
        component="main" 
        sx={{
          ...mainContentStyles,
          marginLeft: sidebarOpen ? '0px' : 0,
          transition: 'margin-left 0.3s ease',
          display: 'flex',
          flexDirection: 'column',
          height: '100vh',
          overflow: 'hidden',
          padding: 0,
        }}
      >
        <CustomerNavbar 
          sidebarOpen={sidebarOpen} 
          onSidebarToggle={onSidebarToggle} 
        />
        <Box 
          sx={{ 
            flex: 1, 
            padding: '1rem',
            overflow: 'auto',
            height: 'calc(100vh - 60px - 60px)', 
            bgcolor: theme.palette.background.paper, 
            '&::-webkit-scrollbar': {
              width: '8px',
            },
            '&::-webkit-scrollbar-track': {
              background: theme.palette.background.paper,
              borderRadius: '4px',
            },
            '&::-webkit-scrollbar-thumb': {
              background: '#c1c1c1',
              borderRadius: '4px',
              '&:hover': {
                background: '#a8a8a8',
              },
            },
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};
export default CustomerLayout;