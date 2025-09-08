import type { SxProps } from "@mui/material"

const logoContainer: SxProps = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer"
}

const logoImage: SxProps = {
  height: { xs: "55px", md: "60px" }, 
  width: "auto"
}

export default {
  logoContainer,
  logoImage
}
