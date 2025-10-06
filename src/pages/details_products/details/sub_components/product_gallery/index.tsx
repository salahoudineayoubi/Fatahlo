import React, { useState } from "react"
import { Box, IconButton } from "@mui/material"
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew"
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos"
import ProductThumbnails from "../ product_thumbnails"

interface ProductGalleryProps {
  images: { url: string; alt: string }[]
  variantThumbnails?: { url: string; alt: string; vid: string }[]
  onVariantHover?: (vid: string) => void
  selectedImage: number
  setSelectedImage: (index: number) => void
  onMainImageClick: () => void
  onPrevImage: () => void
  onNextImage: () => void
  styles: any
}

const VARIANTS_SLIDER_VISIBLE = 6

const ProductGallery: React.FC<ProductGalleryProps> = ({
  images,
  variantThumbnails = [],
  onVariantHover,
  selectedImage,
  setSelectedImage,
  onMainImageClick,
  onPrevImage,
  onNextImage,
  styles,
}) => {
  const [variantStart, setVariantStart] = useState(0)
  const [zoom, setZoom] = useState(false)
  const canSlideUp = variantStart > 0
  const canSlideDown = variantThumbnails.length > variantStart + VARIANTS_SLIDER_VISIBLE

  const visibleVariants = variantThumbnails.slice(
    variantStart,
    variantStart + VARIANTS_SLIDER_VISIBLE
  )

  return (
    <Box sx={{ display: "flex", flexDirection: "row", alignItems: "flex-start" }}>
      {/* Variantes verticales à gauche */}
      {variantThumbnails.length > 0 && (
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", mr: 2 }}>
          <IconButton
            size="small"
            onClick={() => setVariantStart((s) => Math.max(0, s - 1))}
            disabled={!canSlideUp}
            sx={{ mb: 1 }}
          >
            <ArrowBackIosNewIcon fontSize="small" style={{ transform: "rotate(-90deg)" }} />
          </IconButton>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
            {visibleVariants.map((thumb) => (
              <img
                key={thumb.vid}
                src={thumb.url}
                alt={thumb.alt}
                style={{
                  width: 48,
                  height: 48,
                  objectFit: "cover",
                  border: "2px solid #eee",
                  borderRadius: 6,
                  cursor: "pointer",
                  transition: "border 0.2s",
                }}
                onMouseEnter={() => onVariantHover && onVariantHover(thumb.vid)}
                onClick={() => onVariantHover && onVariantHover(thumb.vid)}
              />
            ))}
          </Box>
          <IconButton
            size="small"
            onClick={() =>
              setVariantStart((s) =>
                Math.min(variantThumbnails.length - VARIANTS_SLIDER_VISIBLE, s + 1)
              )
            }
            disabled={!canSlideDown}
            sx={{ mt: 1 }}
          >
            <ArrowForwardIosIcon fontSize="small" style={{ transform: "rotate(-90deg)" }} />
          </IconButton>
        </Box>
      )}

      {/* Image principale */}
      <Box sx={{ flex: 1, position: "relative", minWidth: 0 }}>
        <Box
          sx={{
            ...styles?.mainImageBox,
            overflow: "hidden",
            position: "relative",
            cursor: "zoom-in",
            borderRadius: 3,
            boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
            bgcolor: "#fff",
            mb: 2,
          }}
          onClick={onMainImageClick}
          onMouseEnter={() => setZoom(true)}
          onMouseLeave={() => setZoom(false)}
        >
          <img
            src={images[selectedImage]?.url}
            alt={images[selectedImage]?.alt}
            style={{
              width: "100%",
              maxWidth: 420,
              height: "auto",
              borderRadius: 0,
              boxShadow: "none",
              display: "block",
              margin: 0,
              transition: "transform 0.3s",
              transform: zoom ? "scale(1.12)" : "scale(1)",
              zIndex: 1,
            }}
          />
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            gap: 2,
            mt: 1,
          }}
        >
          <IconButton onClick={onPrevImage} aria-label="Previous image">
            <ArrowBackIosNewIcon />
          </IconButton>
          <ProductThumbnails
            images={images}
            selectedIndex={selectedImage}
            onSelect={setSelectedImage}
            styles={styles}
          />
          <IconButton onClick={onNextImage} aria-label="Next image">
            <ArrowForwardIosIcon />
          </IconButton>
        </Box>
      </Box>
    </Box>
  )
}

export default ProductGallery
