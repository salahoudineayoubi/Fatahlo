import React, { useState } from "react"
import { Box, Typography, IconButton } from "@mui/material"
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew"
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos"
import { Link } from "react-router-dom" // Ajout

interface BannerItem {
  id: number
  image: string
  title: string
  link: string // Ajout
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

  React.useEffect(() => {
    const interval = setInterval(() => {
      handleNext()
    }, 5000)
    return () => clearInterval(interval)
  }, [currentIndex])

  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        minHeight: { xs: 180, sm: 320, md: 420, lg: 500 },
        height: { xs: 180, sm: 320, md: 420, lg: 500 },
        overflow: "hidden",
        mx: "auto",
      }}
    >
      {banners.map((banner, index) => (
        <Link
          to={banner.link}
          key={banner.id}
          style={{
            width: "100%",
            height: "100%",
            position: "absolute",
            top: 0,
            left: `${(index - currentIndex) * 100}%`,
            transition: "left 0.8s cubic-bezier(0.4,0,0.2,1)",
            display: "block",
            textDecoration: "none",
          }}
        >
          <Box
            sx={{
              width: "100%",
              height: "100%",
              backgroundImage: `url(${banner.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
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
                fontSize: { xs: "1.3rem", sm: "2.2rem", md: "3rem", lg: "4rem" },
                textAlign: "center",
                px: 2,
                textShadow: "0 2px 8px rgba(0,0,0,0.5)",
                maxWidth: { xs: "90vw", sm: "70vw" },
                lineHeight: 1.1,
              }}
            >
              {banner.title}
            </Typography>
          </Box>
        </Link>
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
          zIndex: 3,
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
          zIndex: 3,
        }}
      >
        <ArrowForwardIosIcon />
      </IconButton>
    </Box>
  )
}

export default BannerSlider