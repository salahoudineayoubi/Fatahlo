import React from "react"
import { Box } from "@mui/material"
import CategoryList from "@components/categories"

// Import des images depuis le dossier assets
import cat1 from "@assets/images/categories/homme.jpg"
import cat2 from "@assets/images/categories/femmes.jpg"
import cat3 from "@assets/images/categories/enfants.jpg"

const categories = [
  { id: 1, name: "Hommes", image: cat1 },
  { id: 2, name: "Femmes", image: cat2 },
  { id: 3, name: "Enfants", image: cat3 },
  // ...
]

const CategoriesPage: React.FC = () => {
  return (
    <Box sx={{ p: 2 }}>
      <CategoryList categories={categories} />
    </Box>
  )
}

export default CategoriesPage
