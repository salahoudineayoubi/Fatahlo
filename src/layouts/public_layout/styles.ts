import type { SxProps } from "@mui/material"

import { AUTH_PAGE_BG, LIGHT_BLUE } from "../../constants/colors"

const container: SxProps = {
  position: "fixed",
  display: "grid",
  "@media(min-width: 1080px)": {
    gridTemplateColumns: "1fr 1fr"
  },
  gridTemplateRows: "auto",
  alignItems: "center",
  width: "100vw",
  height: "100vh",
  background: AUTH_PAGE_BG,
  overflow: "auto"
}

const contextContainer: SxProps = {
  width: { xs: "33.5rem", md: "33.5rem", xl: "35vw" },
  "@media(max-width:1080px)": {
    width: "33.5rem"
  },
  "@media(max-width:540px)": {
    width: "95vw"
  },
  px: { xs: "3rem" },
  display: "flex",
  flexDirection: "column",
  paddingY: "2rem"
}

const headerContainer: SxProps = {
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between"
}

const outletContainer: SxProps = {
  pt: { xs: "2rem", sm: "3rem", md: "4rem" }
}

const carouselContainer: SxProps = {
  paddingTop: "10rem",
  background: LIGHT_BLUE,
  justifyContent: "center",
  width: { xs: "100vw", md: "27rem" }
}

const logoContainer: SxProps = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "80px", 
  width: "100%", 
  marginBottom: "1rem" 
}

const logoImage: SxProps = {
  height: "80px", 
  width: "auto" 
}

export default {
  container,
  contextContainer,
  headerContainer,
  carouselContainer,
  outletContainer,
  logoContainer,
  logoImage
}
