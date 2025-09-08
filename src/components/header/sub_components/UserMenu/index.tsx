import React from "react"
import { Box, IconButton, Tooltip } from "@mui/material"
import PersonIcon from "@mui/icons-material/Person"
import { useNavigate } from "react-router-dom"
import styles from "./styles"

const UserMenu: React.FC = () => {
  const navigate = useNavigate()

  const handleNavigate = () => {
    navigate("/account") // ✅ redirige vers la page account
  }

  return (
    <Box sx={styles.userMenuContainer}>
      <Tooltip title="Account" arrow placement="bottom">
        <IconButton
          sx={{ bgcolor: "#EBECF0" }}
          onClick={handleNavigate}
        >
          <PersonIcon />
        </IconButton>
      </Tooltip>
    </Box>
  )
}

export default UserMenu
