import React from "react"
import { Box, IconButton } from "@mui/material"

interface Thumbnail {
  url: string
  alt: string
}

interface ProductThumbnailsProps {
  images: Thumbnail[]
  selectedIndex: number
  onSelect: (index: number) => void
  styles?: any
}

const ProductThumbnails: React.FC<ProductThumbnailsProps> = ({
  images,
  selectedIndex,
  onSelect,
  styles,
}) => {
  return (
    <>
      {/* Desktop view: vertical thumbnails */}
      <Box
        sx={{
          display: { xs: "none", md: "flex" },
          flexDirection: "column",
          gap: 2,
          alignItems: "center",
        }}
      >
        {images.map((img, index) => (
          <IconButton
            key={index}
            onClick={() => onSelect(index)}
            sx={{
              p: 0,
              borderRadius: 2,
              overflow: "hidden",
              border: selectedIndex === index ? "2px solid #1976d2" : "2px solid transparent",
              boxShadow: selectedIndex === index ? "0 0 0 2px #90caf9" : "none",
              transition: "all 0.3s",
              "&:hover": {
                borderColor: "#1976d2",
                transform: "scale(1.08)",
              },
            }}
          >
            <img
              src={img.url}
              alt={img.alt}
              style={{
                width: 64,
                height: 64,
                objectFit: "cover",
                borderRadius: 8,
              }}
            />
          </IconButton>
        ))}
      </Box>

      {/* Mobile view: horizontal carousel */}
      <Box
        sx={{
          display: { xs: "flex", md: "none" },
          gap: 2,
          overflowX: "auto",
          pb: 1,
          "&::-webkit-scrollbar": { display: "none" },
        }}
      >
        {images.map((img, index) => (
          <IconButton
            key={index}
            onClick={() => onSelect(index)}
            sx={{
              flex: "0 0 auto",
              p: 0,
              borderRadius: 2,
              overflow: "hidden",
              border: selectedIndex === index ? "2px solid #1976d2" : "2px solid transparent",
              boxShadow: selectedIndex === index ? "0 0 0 2px #90caf9" : "none",
              transition: "all 0.3s",
            }}
          >
            <img
              src={img.url}
              alt={img.alt}
              style={{
                width: 72,
                height: 72,
                objectFit: "cover",
                borderRadius: 8,
              }}
            />
          </IconButton>
        ))}
      </Box>
    </>
  )
}

export default ProductThumbnails
