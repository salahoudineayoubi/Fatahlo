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
    <Box
      component="main"
      sx={{
        width: "100%", 
        minHeight: "100vh",
        mx: "auto",
        pt: `${bannerHeight}px`,
        boxSizing: "border-box",
        overflowX: "hidden",
        overflowY: "auto",
        bgcolor: "#fafbfc",
        px: { xs: 1, sm: 3, md: 6 },
        py: { xs: 1, sm: 2, md: 3 },
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Box width="100%">
        <HomeBanner />
      </Box>
      <Box width="100%" sx={{ mt: { xs: 1, sm: 2 } }}>
        <CategoriesPage />
      </Box>
      <Box width="100%" sx={{ mt: { xs: 2, sm: 3 } }}>
        <Promotion />
      </Box>
      <Box width="100%" sx={{ mt: { xs: 2, sm: 3 } }}>
        <MostPopular />
      </Box>
      <Box width="100%" sx={{ mt: { xs: 2, sm: 3 } }}>
        <NewArrivals />
      </Box>
    </Box>
  )
}

export default Home