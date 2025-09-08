import { Box, useTheme, useMediaQuery } from "@mui/material"
import CategoriesPage from "./categories"
import Promotion from  "./promotion"
import MostPopular from "./most_popular"
import HomeBanner from "./banner"

function Home() {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"))
  const isTablet = useMediaQuery(theme.breakpoints.between("sm", "lg"))

  // Hauteur du banner fixe
  const bannerHeight = 70

  return (
    <Box
      component="main"
      sx={{
        width: "100%",
        mx: "auto",
        px: isMobile ? 1 : isTablet ? 3 : 6,
        pt: `${bannerHeight}px`, // padding-top pour le banner fixe
      }}
    >
      <Box sx={{ mb: 1 }}>
        <HomeBanner />
         <CategoriesPage />
      </Box>

      {/* Sections rapprochées */}
      <Box sx={{ mb: 1 }}>
    
      </Box>
      <Box sx={{ mb: 1 }}>
        <Promotion />
      </Box>
      <Box sx={{ mb: 0 }}> {/* Dernière section pas besoin de marge */}
        <MostPopular />
      </Box>
    </Box>
  )
}

export default Home
