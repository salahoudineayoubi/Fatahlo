import React from "react"
import Informations from "./informations"
import Summary from "./summary"
import { Box, GridLegacy as Grid } from "@mui/material"

function Checkout() {
  return (
    <Box sx={{ bgcolor: "#fff", minHeight: "100vh" }}>
      <Box sx={{ py: 2, display: "flex", justifyContent: "center", alignItems: "center", bgcolor: "#fff", borderBottom: "1px solid #eee" }}>
        <Box>
          <span style={{ fontWeight: 700, fontSize: 22, letterSpacing: 1 }}>Logo</span>
        </Box>
      </Box>
      <Grid
        container
        spacing={{ xs: 2, md: 4 }}
        sx={{
          width: "100%",
          maxWidth: 1200,
          mx: "auto",
          py: { xs: 2, md: 4 },
          px: { xs: 1, sm: 2, md: 3 },
          overflow: "visible"
        }}
      >
        <Grid item xs={12} md={8} sx={{ minWidth: 0 }}>
          <Box sx={{ minWidth: 0, width: 1 }}>
            <Informations />
          </Box>
        </Grid>
        <Grid item xs={12} md={4} sx={{ mt: { xs: 3, md: 0 }, minWidth: 0 }}>
          <Box sx={{ minWidth: 0, width: 1 }}>
            <Summary />
          </Box>
        </Grid>
      </Grid>
    </Box>
  )
}
export default Checkout