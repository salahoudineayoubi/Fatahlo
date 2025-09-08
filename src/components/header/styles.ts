import { HEADER_BG, PRIMARY } from "@constants/colors"
import type { SxProps } from "@mui/material"

const container: SxProps = {
  width: "100%",
  background: PRIMARY,
  zIndex: 98
}

const top: SxProps = {
  display: "flex",
  justifyContent: "flex-end",
  borderBottom: "1px solid #e0e0e0",
  paddingY: "0.5rem",
  paddingX: "5rem"
}
const bottom: SxProps = {
  display: "flex",
  justifyContent: "space-between",
  paddingX: "5rem",
  paddingY: "1rem"
}
const tabs: SxProps = {
  width: "100%",
  borderBottom: "1px solid #e0e0e0",
  borderTop: "1px solid #e0e0e0",
  paddingX: "5rem",
  paddingTop: "1rem"
}

export default {
  container,
  top,
  bottom,
  tabs
}
