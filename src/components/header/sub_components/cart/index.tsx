import React, { useState } from "react"
import useTranslate from "@hooks/use_translate"
import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart"
import { Card, IconButton, Popover } from "@mui/material"
import Button from "@components/button"
import { Link } from "react-router-dom"
import { useTheme } from "@mui/material"

const Cart: React.FC = () => {
  const { translate } = useTranslate()
  const theme = useTheme();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
  const handleMouseEnter = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget)
  }
  const handleClose = () => {
    setAnchorEl(null)
  }
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', position: 'relative' }}>
      <Link to="/cart" style={{ display: "flex", alignItems: "center" }}>
        <IconButton
          sx={{
            position: "relative",
            "&:hover": { bgcolor: theme.palette.action.hover }
          }}
        >
          <ShoppingCartIcon sx={{ color: 'black', fontSize: 38 }} fontSize="inherit" />
          <Box sx={{
            position: 'absolute',
            top: 0,
            right: 0,
            background: '#FFE066',
            color: 'blcack',
            borderRadius: '50%',
            width: 24,
            height: 24,
            fontSize: 14,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 700,
            boxShadow: '0 1px 4px rgba(0,0,0,0.12)'
          }}>0</Box>
        </IconButton>
      </Link>
    </Box>
  )
}
export default Cart