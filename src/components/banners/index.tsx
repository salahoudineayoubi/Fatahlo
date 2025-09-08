import React, { useState } from "react"
import { Box, Typography, IconButton } from "@mui/material"
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew"
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos"

interface BannerItem {
  id: number
  image: string
  title: string
}

interface BannerSliderProps {
  banners: BannerItem[]
}

const BannerSlider: React.FC<BannerSliderProps> = ({ banners }) => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? banners.length - 1 : prev - 1
    )
  }

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev === banners.length - 1 ? 0 : prev + 1
    )
  }

  // auto slide toutes les 5 secondes
  React.useEffect(() => {
    const interval = setInterval(() => {
      handleNext()
    }, 5000)
    return () => clearInterval(interval)
  }, [currentIndex])

  return (
    <Box sx={{ position: "relative", width: "100%", height: "80vh", overflow: "hidden" }}>
      {banners.map((banner, index) => (
        <Box
          key={banner.id}
          sx={{
            width: "100%",
            height: "70%",
            position: "absolute",
            top: 0,
            left: `${(index - currentIndex) * 100}%`,
            transition: "left 0.8s ease-in-out",
            backgroundImage: `url(${banner.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            "&::before": {
              content: '""',
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              zIndex: 1,
            },
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Typography
            variant="h2"
            sx={{
              position: "relative",
              zIndex: 2,
              color: "#fff",
              fontWeight: 900,
              fontSize: { xs: "2rem", sm: "4rem", md: "5rem" },
              textAlign: "center",
              px: 2,
            }}
          >
            {banner.title}
          </Typography>
        </Box>
      ))}

      {/* Boutons de navigation */}
      <IconButton
        onClick={handlePrev}
        sx={{
          position: "absolute",
          top: "50%",
          left: 16,
          transform: "translateY(-50%)",
          bgcolor: "rgba(255,255,255,0.7)",
          "&:hover": { bgcolor: "white" },
        }}
      >
        <ArrowBackIosNewIcon />
      </IconButton>
      <IconButton
        onClick={handleNext}
        sx={{
          position: "absolute",
          top: "50%",
          right: 16,
          transform: "translateY(-50%)",
          bgcolor: "rgba(255,255,255,0.7)",
          "&:hover": { bgcolor: "white" },
        }}
      >
        <ArrowForwardIosIcon />
      </IconButton>
    </Box>
  )
}

export default BannerSlider
