import React from "react"
import Box from "@mui/material/Box"
import type { SxProps } from "@mui/material"
import styles from "./styles"
type LogoProps = {
  sx?: SxProps
}
const Logo: React.FC<LogoProps> = ({ sx }) => {
  return (
    <Box sx={{ ...styles.logoContainer, ...sx }}>
      <Box component="span" sx={{ ...styles.logoImage, fontWeight: 'bold', fontSize: 24 }}>
        Fatahlo
      </Box>
    </Box>
  )
}
export default Logo
