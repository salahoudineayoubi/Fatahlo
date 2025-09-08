import type { SxProps } from "@mui/material"

const cardContainer: SxProps = {
  backgroundColor: "#fff",
  borderRadius: "8px",
  boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
  padding: "1rem",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  textAlign: "center",
  gap: "1rem"
}

const imageStyle: SxProps = {
  objectFit: "contain",
  borderRadius: "8px"
}

const titleStyle: SxProps = {
  fontWeight: "bold"
}

const subtitleStyle: SxProps = {
  color: "gray"
}

export default {
  cardContainer,
  imageStyle,
  titleStyle,
  subtitleStyle
}
