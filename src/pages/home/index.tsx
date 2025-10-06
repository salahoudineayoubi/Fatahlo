import { Box, useTheme, useMediaQuery } from "@mui/material"
import CategoriesPage from "./categories"
import Promotion from  "./promotion"
import MostPopular from "./most_popular"
import HomeBanner from "./banner"
import NewArrivals from "./new_arrivals"

function Home() {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"))
  const isTablet = useMediaQuery(theme.breakpoints.between("sm", "lg"))
  const bannerHeight = 70
  return (
    <Box sx={{ minHeight: "100vh", width: "100vw", display: "flex", flexDirection: "column", bgcolor: "#fafbfc" }}>
      <Box sx={{ flex: 1, width: "100%", minWidth: 0, pt: `${bannerHeight}px`, pb: 0 }}>
        {/* <Box sx={{ mb: { xs: 3, md: 5 } }}>
          <HomeBanner />
        </Box> */}
        <Box sx={{ mb: { xs: 3, md: 5 } }}>
          <CategoriesPage />
        </Box>
        <Box sx={{ mb: { xs: 3, md: 5 } }}>
          <Promotion />
        </Box>
        <Box sx={{ mb: { xs: 3, md: 5 } }}>
          <MostPopular />
        </Box>
        <Box sx={{ mb: { xs: 3, md: 5 } }}>
          <NewArrivals />
        </Box>
      </Box>
    </Box>
  )
}
export default Home