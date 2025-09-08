import type { SxProps } from "@mui/material"

const container: SxProps = {
  width: "100%"
}

const selectGroupContainer: SxProps = {
  display: "grid",
  gridTemplateColumns: { xs: "1fr", sm: "repeat(1, 1fr)" },
  width: "100%",
  rowGap: { xs: 3, sm: 2 },
  columnGap: 2,
  "& label": {
    marginLeft: "0 !important"
  }
}

const selectOption: SxProps = {
  borderRadius: 2,
  width: "100%",
  height: "1.5rem"
}

const otherInput: SxProps = {
  width: "100%",
  minHeight: "100%"
}

export default { container, selectGroupContainer, selectOption, otherInput }
