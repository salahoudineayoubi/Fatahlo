import React from "react"
import { Typography, Box } from "@mui/material"

const ProductMainInfo = ({ product, styles }: any) => (
  <Box>
    <Typography sx={{ fontWeight: 700, fontSize: 28, mb: 1, color: "#222" }}>
      {product.productNameEn || product.productName}
    </Typography>
    <Typography sx={{ color: "#888", fontSize: 16, mb: 1 }}>
      {product.supplierName ? `By ${product.supplierName}` : ""}
    </Typography>
    <Typography sx={{ color: "primary.main", fontWeight: 700, fontSize: 28, mb: 2 }}>
      {product.sellPrice} $
    </Typography>
    {/* Ajoute d'autres infos ici si besoin */}
  </Box>
)

export default ProductMainInfo
