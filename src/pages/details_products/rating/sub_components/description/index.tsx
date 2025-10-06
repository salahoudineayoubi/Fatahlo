import React from "react"
import { Box, Typography } from "@mui/material"

const ProductAdvancedDescription = ({ productPro, productProEn }: any) => {
  if (!productPro && !productProEn) return null
  return (
    <Box sx={{ mb: 2 }}>
      <Typography variant="subtitle2" fontWeight={600}>
        Description avancée :
      </Typography>
      <Typography variant="body2" sx={{ whiteSpace: "pre-line" }}>
        {productProEn || productPro}
      </Typography>
    </Box>
  )
}

export default ProductAdvancedDescription