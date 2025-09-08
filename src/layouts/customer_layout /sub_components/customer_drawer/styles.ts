import { SxProps, Theme } from '@mui/material/styles';

export const drawerStyles = (theme: Theme): SxProps<Theme> => ({
  '& .MuiDrawer-paper': {
    width: 280,
    bgcolor: theme.palette.background.paper,
    borderRight: `1px solid ${theme.palette.divider}`,
    overflowX: 'hidden',
    transition: 'width 0.3s ease',
    boxShadow: 'none',
    color: theme.palette.text.primary,
  },
});

export const searchContainerStyles = (theme: Theme): SxProps<Theme> => ({
  p: 1.5,
  borderBottom: `1px solid ${theme.palette.divider}`,
  bgcolor: theme.palette.background.paper,
});

export const searchInputStyles = (theme: Theme): SxProps<Theme> => ({
  position: 'relative',
  '& input': {
    width: '100%',
    pl: 4,
    pr: 2,
    py: 1.2,
    fontSize: '0.875rem',
    color: theme.palette.text.primary,
    bgcolor: theme.palette.action.selected,
    borderRadius: '8px',
    transition: 'all 0.2s ease',
    '&::placeholder': {
      color: theme.palette.text.disabled,
      fontSize: '0.85rem',
    },
    '&:focus': {
      bgcolor: theme.palette.background.paper,
      boxShadow: `0 0 0 2px ${theme.palette.primary.main}30`,
    },
  },
});

export const navigationStyles = (theme: Theme): SxProps<Theme> => ({
  p: 2,
  height: 'calc(100vh - 200px)',
  overflowY: 'auto',
  bgcolor: theme.palette.background.paper,
});

export const menuItemStyles = (theme: Theme): SxProps<Theme> => ({
  display: 'flex',
  alignItems: 'center',
  padding: '12px 16px',
  color: theme.palette.text.secondary,
  textDecoration: 'none',
  borderRadius: '8px',
  transition: 'all 0.2s ease',
  mb: 0.5,
  fontSize: '0.9rem',
  fontWeight: 500,
  cursor: 'pointer',
  '&:hover': {
    color: theme.palette.primary.main,
    // bgcolor: theme.palette.action.selected,
  },
});

export const subMenuStyles = (theme: Theme): SxProps<Theme> => ({
  // bgcolor: theme.palette.action.selected,
  borderRadius: '8px',
  mt: 1,
  py: 1,
  ml: 2,
});

export const expandIconStyles = (theme: Theme): SxProps<Theme> => ({
  width: 16,
  height: 16,
  transition: 'transform 0.2s ease',
  color: theme.palette.text.disabled,
  ml: 'auto',
});

export const menuIconStyles = (theme: Theme): SxProps<Theme> => ({
  mr: 2,
  width: 20,
  height: 20,
  color: theme.palette.text.disabled,
});

export const subMenuIconStyles = (theme: Theme): SxProps<Theme> => ({
  mr: 2,
  width: 4,
  height: 4,
  color: theme.palette.text.disabled,
  borderRadius: '50%',
  bgcolor: 'currentColor',
});

export const activeMenuItemStyles = (theme: Theme): SxProps<Theme> => ({
  ...menuItemStyles(theme),
  color: theme.palette.primary.main,
  fontWeight: 800,
  '&:hover': {
    color: theme.palette.primary.main,
  },
});


export const drawerTitleStyles: SxProps<Theme> = (theme) => ({
  fontSize: '1.125rem',
  fontWeight: 700,
  marginBottom: theme.spacing(2),
  color: theme.palette.text.primary,
});