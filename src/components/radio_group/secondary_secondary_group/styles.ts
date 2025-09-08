import type { SxProps } from "@mui/material"

import { RADIO_BG } from "@constants/colors"

const container: SxProps = {
  width: "100%"
}

const radioGroupContainer: SxProps = {
  display: "grid",
  gridTemplateColumns: { xs: "1fr", sm: "repeat(1, 1fr)" },
  width: "100%",
  rowGap: { xs: 3, sm: 2 },
  columnGap: 2,
  "& label": {
    marginLeft: "0 !important"
  }
}

const radioOption: SxProps = {
  background: RADIO_BG,
  borderRadius: 2,
  width: "100%",
  px: 2,
  height: "3.5rem"
}

const otherInput: SxProps = {
  background: RADIO_BG,
  width: "100%",
  minHeight: "100%"
}

export default { container, radioGroupContainer, radioOption, otherInput }
