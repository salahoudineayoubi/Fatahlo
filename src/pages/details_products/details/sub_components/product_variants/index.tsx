import React from "react"
import { Box, Typography } from "@mui/material"

interface Variant {
  vid: string
  variantName?: string
  variantNameEn?: string
  variantProperty?: string // couleur
  variantSize?: string     // taille
  variantImage?: string
}

interface ProductVariantsProps {
  variants: Variant[]
  selectedVariantId?: string
  onSelect?: (vid: string) => void
  styles?: any
}

const ProductVariants: React.FC<ProductVariantsProps> = ({
  variants,
  selectedVariantId,
  onSelect,
  styles,
}) => {
  if (!variants || variants.length === 0) return null

  // Regroupe par couleur
  const colorMap = new Map<string, Variant[]>()
  variants.forEach(v => {
    if (v.variantProperty) {
      if (!colorMap.has(v.variantProperty)) colorMap.set(v.variantProperty, [])
      colorMap.get(v.variantProperty)!.push(v)
    }
  })

  // Récupère toutes les tailles uniques
  const sizes = Array.from(new Set(variants.map(v => v.variantSize).filter(Boolean)))

  return (
    <Box sx={{ mb: 2 }}>
      {/* Couleurs */}
      {colorMap.size > 0 && (
        <Box sx={{ mb: 2 }}>
          <Typography fontWeight={600} mb={1}>Couleur</Typography>
          <Box sx={{ display: "flex", gap: 1 }}>
            {Array.from(colorMap.entries()).map(([color, vars]) => {
              const v = vars[0]
              return (
                <Box
                  key={color}
                  onClick={() => onSelect?.(v.vid)}
                  sx={{
                    border: selectedVariantId === v.vid ? "2px solid #1976d2" : "1px solid #ccc",
                    borderRadius: 2,
                    p: 0.5,
                    cursor: "pointer",
                    bgcolor: selectedVariantId === v.vid ? "#e3f2fd" : "#fff",
                    boxShadow: selectedVariantId === v.vid ? "0 0 0 2px #90caf9" : "none",
                    transition: "all 0.2s",
                  }}
                >
                  <img
                    src={v.variantImage}
                    alt={v.variantNameEn || v.variantName || color}
                    style={{ width: 40, height: 40, objectFit: "cover", borderRadius: 6 }}
                  />
                </Box>
              )
            })}
          </Box>
        </Box>
      )}

      {/* Tailles */}
      {sizes.length > 0 && (
        <Box>
          <Typography fontWeight={600} mb={1}>Taille</Typography>
          <Box sx={{ display: "flex", gap: 1 }}>
            {sizes.map(size => {
              const v = variants.find(v => v.variantSize === size)!
              return (
                <Box
                  key={size}
                  onClick={() => onSelect?.(v.vid)}
                  sx={{
                    border: selectedVariantId === v.vid ? "2px solid #1976d2" : "1px solid #ccc",
                    borderRadius: 2,
                    px: 2,
                    py: 0.5,
                    cursor: "pointer",
                    bgcolor: selectedVariantId === v.vid ? "#e3f2fd" : "#fff",
                    fontWeight: 500,
                    boxShadow: selectedVariantId === v.vid ? "0 0 0 2px #90caf9" : "none",
                    transition: "all 0.2s",
                  }}
                >
                  {size}
                </Box>
              )
            })}
          </Box>
        </Box>
      )}
    </Box>
  )
}

export default ProductVariants
