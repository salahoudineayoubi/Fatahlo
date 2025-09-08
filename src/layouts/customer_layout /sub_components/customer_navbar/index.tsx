import React, { useContext } from 'react';
import { Box, IconButton, useTheme } from '@mui/material';
import { Menu, Brightness4, Brightness7 } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import UserProfile from "./sub_components/user_profile";
import LanguageSelector from '@components/language_selector';
import Link from '@components/link';
import useTranslate from '@hooks/use_translate';
import { CustomerThemeContext } from 'theme/CustomerThemeProvider';
import {
  navbarContainerStyles,
  leftContainerStyles,
  iconButtonStyles,
  rightContainerStyles,
} from './styles';
import Cart from "./sub_components/cart";
import { Link as RouterLink } from 'react-router-dom';
interface CustomerNavbarProps {
  sidebarOpen: boolean;
  onSidebarToggle: () => void;
}
const CustomerNavbar = ({ sidebarOpen, onSidebarToggle }: CustomerNavbarProps) => {
  const navigate = useNavigate();
  const t = useTranslate();
  const { toggleTheme, mode } = useContext(CustomerThemeContext);
  const theme = useTheme();
  const handleHomeClick = () => navigate('/');
  return (
    <Box sx={navbarContainerStyles(theme)}>
      <Box sx={leftContainerStyles}>
        <IconButton onClick={onSidebarToggle} sx={iconButtonStyles(theme)}>
          <Menu />
        </IconButton>
      </Box>
      <Box sx={{ flex: 1, display: 'flex', justifyContent: 'right' }}>
        <Box>
        
        </Box>
      </Box>
      <Box sx={rightContainerStyles}>
        <LanguageSelector />
        <Cart count={0} />
        <Box
          component={RouterLink}
          to="/seller/register"
          sx={{
            ml: 2,
            fontWeight: 600,
            color: mode === 'light' ? '#222' : theme.palette.text.primary,
            textDecoration: 'none'
          }}
        >
          {t.translate("become_seller", "Become a seller")}
        </Box>
        <IconButton onClick={toggleTheme} sx={iconButtonStyles(theme)}>
          {mode === 'light' ? <Brightness4 /> : <Brightness7 />}
        </IconButton>
        <UserProfile />
      </Box>
    </Box>
  );
};
export default CustomerNavbar;