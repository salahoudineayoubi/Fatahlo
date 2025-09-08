import type { SxProps } from "@mui/material"
import { PRIMARY } from "@constants/colors"

export const container: SxProps = {
  display: "flex",
  alignItems: "center",
  width: 500,
  borderRadius: 2
}

export const textField: SxProps = {
  flex: 1,
  "& .MuiInputBase-root": {
    height: 36,
    paddingRight: 1,
    borderRadius: 2,
    backgroundColor: "#f2f2f2"
  },
  "& input": {
    padding: "10px 0",
    fontSize: "0.9rem"
  }
}

export const icon: SxProps = {
  color: PRIMARY,
  cursor: "pointer"
}
