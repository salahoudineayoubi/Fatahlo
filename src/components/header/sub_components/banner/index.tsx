import React, { useEffect, useState } from "react"
import { Box } from "@mui/material"
import banner1 from "@assets/images/banners/banner-1.png"
import banner2 from "@assets/images/banners/banner-1.png"
import banner3 from "@assets/images/banners/banner-1.png"

const banners = [banner1, banner2, banner3]

const Banner: React.FC = () => {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % banners.length)
    }, 4000) // Slide rapide : 2 secondes
    return () => clearInterval(interval)
  }, [])

  return (
    <Box sx={{
      width: '100%',
      minHeight: 70,
      bgcolor: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      px: 0,
      py: 0,
      boxSizing: 'border-box',
      position: 'relative',
      overflow: 'hidden',
    }}>
    <img
  src={banners[index]}
  alt="Banner"
  style={{
    width: '100%',
    height: '70px',
    maxHeight: '15vw', // Limite la hauteur sur desktop
    objectFit: 'cover',
    transition: 'opacity 0.5s'
  }}
/>
    </Box>
  )
}

export default Banner
