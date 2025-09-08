import type { SxProps } from "@mui/material"
import { PRIMARY } from "@constants/colors"

const container: SxProps = {
  display: "flex",
  flex: 1
}

const createOne: SxProps = {
  color: PRIMARY,
  fontWeight: 500,
  cursor: "pointer",
  "&:hover": {
    textDecoration: "underline"
  }
}

export default { container, createOne }
