import React from "react"
import { Box, Typography } from "@mui/material"
import CategoryList from "@components/categories"

import cat1 from "@assets/images/categories/homme.jpg"
import cat2 from "@assets/images/categories/femmes.jpg"
import cat3 from "@assets/images/categories/enfants.jpg"

const categories = [
  { id: 1, name: "Hommes", image: cat1, link: "/categories/hommes" },
  { id: 2, name: "Femmes", image: cat2, link: "/categories/femmes" },
  { id: 3, name: "Enfants", image: cat3, link: "/categories/enfants" },
]

const CategoriesPage: React.FC = () => (
  <Box sx={{ p: { xs: 1, sm: 2, md: 3 } }}>
    <Typography
      variant="h4"
      align="center"
      sx={{ fontWeight: 700, mb: 3, letterSpacing: 1 }}
    >
      SHOP BY CATEGORY
    </Typography>
    <CategoryList categories={categories} />
  </Box>
)

export default CategoriesPage