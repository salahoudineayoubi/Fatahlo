import { SxProps, Theme } from '@mui/material/styles';

export const navbarContainerStyles = (theme: Theme): SxProps<Theme> => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  px: 3,
  py: 1,
  bgcolor: theme.palette.mode === 'light' ? theme.palette.primary.main : theme.palette.background.paper,
  color: theme.palette.primary.contrastText,
  borderBottom: `1px solid ${theme.palette.divider}`,
  position: 'sticky',
  top: 0,
  zIndex: 1200,
  height: 64,
});

export const leftContainerStyles: SxProps<Theme> = {
  display: 'flex',
  alignItems: 'center',
};

export const iconButtonStyles = (theme: Theme): SxProps<Theme> => ({
  color: theme.palette.primary.contrastText,
  mr: 1,
  '&:hover': {
    backgroundColor: theme.palette.action.hover,
  },
});

export const rightContainerStyles: SxProps<Theme> = {
  display: 'flex',
  alignItems: 'center',
  gap: 1,
};

export const navLinksContainer = {
  display: 'flex',
  alignItems: 'center',
  ml: 3,
};

export const navLink = (theme: Theme) => ({
  color: theme.palette.text.primary,
  fontWeight: 700,
  fontSize: { xs: 13, sm: 14, md: 15 },
  mr: { xs: 1, sm: 2, md: 2 },
  cursor: 'pointer',
  whiteSpace: 'nowrap',
  transition: 'color 0.2s',
  '&:hover': {
    color: theme.palette.primary.main,
  },
});

export const navLinkActive = (theme: Theme) => ({
  ...navLink(theme),
  color: theme.palette.primary.main,
  borderBottom: `2px solid ${theme.palette.primary.main}`,
  pb: '2px',
});

export const addNewBtn = {
  ml: { xs: 1, sm: 2 },
  fontSize: { xs: 12, sm: 13 },
  py: 0.5,
  px: 2,
};
