import type { SxProps } from "@mui/material"
import { PRIMARY } from "@constants/colors"

const container: SxProps = {
  display: "inline-flex",
  gap: 2,
  alignItems: "center",
  justifyContent: "center",
  padding: 0,
  width: "auto",
  height: "auto"
}

const countryButton: SxProps = {
  display: "flex",
  gap: { xs: 0, xl: 1 },
  cursor: "pointer"
}

const popup: SxProps = {
  width: "300px",
  padding: 2,
  textAlign: "center"
}

export default {
  container,
  countryButton,
  popup
}
