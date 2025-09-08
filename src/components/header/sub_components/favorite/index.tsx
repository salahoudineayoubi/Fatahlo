import React, { useState } from "react"
import Box from "@mui/material/Box"
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder"
import styles from "./styles"
import { IconButton } from "@mui/material"

const Favorite: React.FC = () => {
  const [anchorEl, setAnchorEl] = useState<boolean>(false)
  const handleMouseEnter = () => {
    setAnchorEl(true)
  }
  const handleMouseLeave = () => {
    setAnchorEl(false)
  }

  return (
    <Box
      sx={styles.cartContainer}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <IconButton
        sx={{
          bgcolor: "#EBECF0",
          position: "relative",
          "&:hover": { bgcolor: "#e0e0e0" }
        }}
      >
        <FavoriteBorderIcon color={anchorEl ? "primary" : "inherit"} />
        <Box sx={styles.badge}>0</Box>
      </IconButton>
    </Box>
  )
}

export default Favorite
