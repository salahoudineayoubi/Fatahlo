import { PRIMARY } from "@constants/colors"
import type { SxProps } from "@mui/material"

const row: SxProps = {
  pt: 2,
  gap: 2,
  display: "flex",
  flexDirection: { xs: "column", lg: "row" }
}

const linkColor: SxProps = {
  display: "inline",
  color: PRIMARY,
  cursor: "pointer"
}

export default { linkColor, row }
