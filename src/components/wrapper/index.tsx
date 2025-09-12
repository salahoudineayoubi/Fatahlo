import React from "react"
import { Box } from "@mui/material"

const Wrapper = ({ children }: { children: React.ReactNode }) => (
  <Box
    sx={{
      width: "100%",
      maxWidth: 700,
      mx: "auto",
      px: { xs: 1.5, sm: 3, md: 4 },
      py: { xs: 2, md: 4 },
      bgcolor: "#fff",
      fontFamily: "Inter, Arial, sans-serif",
      minHeight: "100vh",
      boxSizing: "border-box"
    }}
  >
    {children}
  </Box>
)

export default Wrapper