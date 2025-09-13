import React from "react"
import Informations from "./informations"
import Summary from "./summary"
import { Box, useMediaQuery, useTheme } from "@mui/material"

function Checkout() {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down("md"))
  return (
    <Box sx={{ bgcolor: "#fff", minHeight: "100vh", width: "100vw", display: "flex", flexDirection: "column" }}>
      <Box sx={{ py: 2, display: "flex", justifyContent: "center", alignItems: "center", bgcolor: "#fff", borderBottom: "1px solid #eee" }}>
        <Box>
          <span style={{ fontWeight: 700, fontSize: 22, letterSpacing: 1 }}>Logo</span>
        </Box>
      </Box>
      <Box
        sx={{
          flex: 1,
          width: "100%",
          maxWidth: 1200,
          mx: "auto",
          py: { xs: 2, md: 4 },
          px: { xs: 1, sm: 2, md: 3 },
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          gap: { xs: 3, md: 4 },
        }}
      >
        <Box sx={{ flex: 2, minWidth: 0, width: "100%", mb: { xs: 3, md: 0 } }}>
          <Informations />
        </Box>
        <Box sx={{ flex: 1, minWidth: 0, width: "100%" }}>
          <Summary />
        </Box>
      </Box>
    </Box>
  )
}
export default Checkout