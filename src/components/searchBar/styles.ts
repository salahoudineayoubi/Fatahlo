import type { SxProps } from "@mui/material"
import { PRIMARY } from "@constants/colors"

export const container: SxProps = {
  display: "flex",
  alignItems: "center",
  width: { xs: "100%", sm: 350, md: 400, lg: 500 },
  borderRadius: 999,
  backgroundColor: "#f2f2f2",
  boxShadow: 1,
}

export const textField: SxProps = {
  flex: 1,
  "& .MuiInputBase-root": {
    height: 42,
    borderRadius: 999,
    backgroundColor: "#f2f2f2",
    px: 2,
  },
  "& input": {
    padding: "10px 0",
    fontSize: "1rem",
  },
}

export const icon: SxProps = {
  color: PRIMARY,
  cursor: "pointer",
}