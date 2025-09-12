import React from "react"
import { useParams } from "react-router-dom"
import { Box, Typography } from "@mui/material"

const CategoryPage = () => {
  const { category } = useParams<{ category: string }>()

  // Ici tu peux charger dynamiquement les produits de la catégorie
  return (
    <Box sx={{ p: { xs: 1, sm: 2, md: 3 } }}>
      <Typography
        variant="h4"
        align="center"
        sx={{ fontWeight: 700, mb: 3, letterSpacing: 1 }}
      >
        {category ? category.charAt(0).toUpperCase() + category.slice(1) : ""}
      </Typography>
      {/* Affiche ici les produits ou le contenu de la catégorie */}
    </Box>
  )
}

export default CategoryPage