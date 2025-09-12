import React, { useEffect } from "react"
import { Box, Typography } from "@mui/material"

type ProductViewedToastProps = {
  productName: string
  open: boolean
  onClose: () => void
  duration?: number // en ms, par défaut 3000
}

const ProductViewedToast: React.FC<ProductViewedToastProps> = ({
  productName,
  open,
  onClose,
  duration = 3000,
}) => {
  useEffect(() => {
    if (open) {
      const timer = setTimeout(onClose, duration)
      return () => clearTimeout(timer)
    }
  }, [open, duration, onClose])

  if (!open) return null

  return (
    <Box
      sx={{
        position: "fixed",
        top: 24,
        left: "50%",
        transform: "translateX(-50%)",
        bgcolor: "#111",
        color: "#fff",
        px: 3,
        py: 1.5,
        borderRadius: 2,
        boxShadow: 3,
        zIndex: 3000,
        display: "flex",
        alignItems: "center",
        fontWeight: "bold",
        fontSize: 16,
      }}
    >
      <span role="img" aria-label="fire">🔥</span>
      <Typography component="span" sx={{ mx: 1, fontWeight: "bold" }}>
        Vous avez déjà consulté&nbsp;{productName}
      </Typography>
      <span role="img" aria-label="fire">🔥</span>
    </Box>
  )
}

export default ProductViewedToast