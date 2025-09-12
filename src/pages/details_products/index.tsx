import React from "react"
import { Box, useTheme, useMediaQuery } from "@mui/material"
import { useParams } from "react-router-dom"
import ProductPage from "./details" 

function DetailsProduct() {
  const { id } = useParams<{ id: string }>()
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"))
  const isTablet = useMediaQuery(theme.breakpoints.between("sm", "lg"))

  const bannerHeight = 70

  return (
    <Box
      component="main"
      sx={{
        width: "100%",
        mx: "auto",
        px: isMobile ? 1 : isTablet ? 3 : 6,
        pt: `${bannerHeight}px`,
      }}
    >
      <Box>
        {/* Passe l'id à ProductPage si besoin */}
        <ProductPage />
        <Box sx={{ mt: 1 }} />
        <Box sx={{ mt: 2 }} />
        <Box sx={{ mt: 2 }}>
          {/* <RatingTabs /> */}
        </Box>
      </Box>
    </Box>
  )
}
export default DetailsProduct