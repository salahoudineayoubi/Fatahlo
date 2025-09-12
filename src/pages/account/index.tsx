import React from "react"
import { Box, Typography, useMediaQuery, useTheme } from "@mui/material"
import Login from "./sub_components/login"
import CreateCustomer from "./sub_components/create_customer"

const AccountPage: React.FC = () => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down("md"))

  return (
    <Box sx={{ minHeight: "80vh", py: 6 }}>
      <Typography
        variant="h3"
        align="center"
        sx={{ mb: 1, fontFamily: "Cormorant Garamond, serif" }}
      >
        SIGN IN TO YOUR ACCOUNT
      </Typography>
      <Typography align="center" sx={{ mb: 6, fontSize: 18 }}>
        Please create a new account to explore this experience.
      </Typography>
      <Box
        sx={{
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          gap: 6,
          maxWidth: 1400,
          mx: "auto",
          alignItems: "flex-start",
          justifyContent: "center",
        }}
      >
        <Box sx={{ flex: 1, minWidth: 320 }}>
          <Login />
        </Box>
        <Box sx={{ flex: 1, minWidth: 320 }}>
          <CreateCustomer />
        </Box>
      </Box>
    </Box>
  )
}

export default AccountPage