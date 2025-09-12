import React from "react"
import { Box, Typography } from "@mui/material"

const AllProductsPage = () => (
  <Box sx={{ p: { xs: 1, sm: 2, md: 3 } }}>
    <Typography variant="h4" align="center" sx={{ fontWeight: 700, mb: 3 }}>
      All Products
    </Typography>
    {/* Ici tu affiches la liste de tous les produits */}
  </Box>
)

export default AllProductsPage