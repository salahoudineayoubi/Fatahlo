import React, { useState } from "react"
import { Box, IconButton, Tooltip, Typography, Menu, MenuItem } from "@mui/material"
import PersonIcon from "@mui/icons-material/Person"
import { useNavigate } from "react-router-dom"
import styles from "./styles"

const UserMenu: React.FC = () => {
  const navigate = useNavigate()
  const userStr = localStorage.getItem("user")
  const user = userStr && userStr !== "undefined" ? JSON.parse(userStr) : null
  const isLoggedIn = !!user && !!user.firstName
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)

  const handleNavigate = (event: React.MouseEvent<HTMLElement>) => {
    if (isLoggedIn) {
      setAnchorEl(event.currentTarget)
    } else {
      navigate("/account")
    }
  }

  const handleClose = () => setAnchorEl(null)

  const handleAccount = () => {
    handleClose()
    navigate("/account")
  }

  const handleLogout = () => {
    localStorage.removeItem("user")
    localStorage.removeItem("token")
    handleClose()
    navigate("/")
    window.location.reload() // Pour forcer le refresh du header
  }

  return (
    <Box sx={styles.userMenuContainer}>
      <Tooltip title={isLoggedIn ? `Welcome, ${user.firstName}` : "Account"} arrow placement="bottom">
        <IconButton
          sx={{ bgcolor: "#EBECF0" }}
          onClick={handleNavigate}
        >
          {isLoggedIn
            ? <Typography sx={{ fontWeight: 600, px: 1 }}>{`Welcome, ${user.firstName}`}</Typography>
            : <PersonIcon />}
        </IconButton>
      </Tooltip>
      {isLoggedIn && (
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleClose}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        >
          <MenuItem onClick={handleAccount}>Mon compte</MenuItem>
          <MenuItem onClick={handleLogout}>Déconnexion</MenuItem>
        </Menu>
      )}
    </Box>
  )
}
export default UserMenu
