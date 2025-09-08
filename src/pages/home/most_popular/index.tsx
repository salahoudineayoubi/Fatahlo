import React from "react"
import { Box, Typography } from "@mui/material"
import ProductCarousel from "@components/product_carousel"
import { products as mockProducts } from "@utils/fake"

const products = mockProducts.slice(0, 8).map((p) => ({
  id: p.id,
  name: p.name,
  image: Array.isArray(p.images) ? p.images[0] : p.images,
  price: p.price + " FCFA",
}))

const MostPopular: React.FC = () => {
  return (
    <Box sx={{ width: "100%", py: 4 }}>
      <Typography variant="h5" align="center" fontWeight={500} letterSpacing={2} mb={4}>
        MOST POPULAR
      </Typography>
      <ProductCarousel products={products} />
    </Box>
  )
}

export default MostPopular
