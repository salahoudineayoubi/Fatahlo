import React, { useState } from "react";
import { Box, Typography, Avatar, Menu, MenuItem, Divider } from "@mui/material";
import { Person, Logout } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import avatarImage from "@assets/images/avatar/avatar.jpg";

const userProfileContainerStyles = {
  display: 'flex',
  alignItems: 'center',
  gap: 1,
  cursor: 'pointer',
  '&:hover': {
    opacity: 0.8
  }
};
const userAvatarStyles = {
  width: 32,
  height: 32,
  border: '2px solid rgba(255, 255, 255, 0.3)'
};
const userInfoStyles = {
  display: { xs: 'none', sm: 'block' },
  textAlign: 'left'
};
const userNameStyles = {
  fontWeight: 500,
  lineHeight: 1.2,
  color: 'inherit'
};
const userRoleStyles = {
  opacity: 0.7,
  lineHeight: 1,
  color: 'inherit'
};

interface UserProfileProps {
  userName?: string;
  userRole?: string;
  avatarSrc?: string;
  onProfileClick?: () => void;
}

function UserProfile({ 
  userName = "John Doe", 
  userRole = "Customer", 
  avatarSrc = avatarImage,
  onProfileClick 
}: UserProfileProps) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const navigate = useNavigate();
  const open = Boolean(anchorEl);

  const handleMouseEnter = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMouseLeave = () => {
    setAnchorEl(null);
  };

  const handleProfileClick = () => {
    if (onProfileClick) {
      onProfileClick();
    } else {
      navigate('/customer/profile');
    }
    setAnchorEl(null);
  };

  const handleLogout = () => {
    // Handle logout logic here
    setAnchorEl(null);
  };

  return (  
    <Box 
      sx={userProfileContainerStyles} 
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Avatar src={avatarSrc} alt="User Avatar" sx={userAvatarStyles} />
      <Box sx={userInfoStyles}>
        <Typography variant="body2" sx={userNameStyles}>{userName}</Typography>
        <Typography variant="caption" sx={userRoleStyles}>{userRole}</Typography>
      </Box>
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleMouseLeave}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        sx={(theme) => ({
          '& .MuiPaper-root': {
            minWidth: 120,
            boxShadow: theme.shadows[2],
            border: `1px solid ${theme.palette.divider}`,
            borderRadius: 1,
            mt: 1,
            background: theme.palette.background.paper,
          },
          '& .MuiMenuItem-root': {
            fontSize: '0.875rem',
            padding: '8px 16px',
            gap: 1,
            '&:hover': {
              backgroundColor: theme.palette.action.hover,
              color: theme.palette.primary.main,
            },
          },
          '& .MuiDivider-root': {
            margin: 0,
          },
        })}
        MenuListProps={{
          'aria-labelledby': 'user-profile-button',
        }}
      >
        <MenuItem onClick={handleProfileClick}>
          <Person fontSize="small" />
          Profile
        </MenuItem>
        <Divider />
        <MenuItem onClick={handleLogout}>
          <Logout fontSize="small" />
          Logout
        </MenuItem>
      </Menu>
    </Box>
  );
}
export default UserProfile;
