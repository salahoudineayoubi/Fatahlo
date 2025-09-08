import type { SxProps } from "@mui/material"
import { PRIMARY, MAIN_PAGE_BG, NAV_PANEL_BG, INPUT_LABEL_BLUR } from "@constants/colors"

export const sidebarStyles: SxProps = {
  width: 256,
  bgcolor: NAV_PANEL_BG,
  color: 'white',
  minHeight: '100vh',
  boxSizing: 'border-box',
  display: 'flex',
  flexDirection: 'column',
  '& .search-input': {
    bgcolor: 'rgba(255, 255, 255, 0.1)',
    color: 'white',
    '&::placeholder': {
      color: INPUT_LABEL_BLUR,
    },
    '&:focus': {
      outline: 'none',
      ring: 2,
      ringColor: PRIMARY,
    }
  },
  '& .nav-item': {
    display: 'flex',
    alignItems: 'center',
    px: 2,
    py: 1.5,
    color: 'white',
    textDecoration: 'none',
    borderRadius: 1,
    transition: 'all 0.2s ease',
    '&:hover': {
      bgcolor: 'rgba(255, 255, 255, 0.1)',
      color: PRIMARY,
    },
  }
}

export const mainContentStyles: SxProps = {
  flex: 1,
  bgcolor: MAIN_PAGE_BG,
  width: '100%',
}

export const scrollbarStyles = {
  '&::-webkit-scrollbar': {
    width: '6px',
  },
  '&::-webkit-scrollbar-track': {
    background: 'rgba(255, 255, 255, 0.1)',
    borderRadius: '3px',
  },
  '&::-webkit-scrollbar-thumb': {
    background: 'rgba(255, 255, 255, 0.3)',
    borderRadius: '3px',
    '&:hover': {
      background: 'rgba(255, 255, 255, 0.5)',
    },
  },
}