import type { SxProps } from "@mui/material"

const cartContainer: SxProps = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  padding: 0,
  width: "auto",
  height: "auto"
}

const cartPopup: SxProps = {
  width: "250px",
  padding: 2,
  textAlign: "center"
}
const badge: SxProps = {
  position: "absolute",
  top: -10,
  right: -10,
  backgroundColor: "red",
  color: "white",
  fontSize: "0.75rem",
  borderRadius: "50%",
  width: 20,
  height: 20,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontWeight: 500,
  zIndex: 1
}

export default {
  cartContainer,
  badge,
  cartPopup
}
