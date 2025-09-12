import React from "react"
import { Box, Typography } from "@mui/material"

type Category = {
  id: number
  name: string
  image: string
  link: string
}

type Props = {
  categories: Category[]
}
const CategoryList: React.FC<Props> = ({ categories }) => (
  <Box
    sx={{
      display: "grid",
      gridTemplateColumns: {
        xs: "1fr", // 1 colonne sur mobile
        sm: "1fr 1fr 1fr", // 3 colonnes sur tablette
        md: "1fr 1fr 1fr 1fr", // 4 colonnes sur desktop
      },
      gap: { xs: 3, md: 4 },
      width: "100%",
      justifyItems: "center",
    }}
  >
    {categories.map((cat) => (
      <Box
        key={cat.id}
        component="a"
        href={cat.link}
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textDecoration: "none",
          width: "100%",
          maxWidth: { xs: 340, sm: 220, md: 240 }, // plus large sur mobile
          minWidth: 0,
        }}
      >
        <Box
          component="img"
          src={cat.image}
          alt={cat.name}
          sx={{
            width: "100%",
            height: { xs: 200, sm: 160, md: 200 }, // plus haut sur mobile
            objectFit: "cover",
            borderRadius: 2,
            mb: 1,
            boxShadow: 2,
            transition: "height 0.2s",
          }}
        />
        <Typography
          variant="subtitle1"
          sx={{ fontWeight: 600, color: "text.primary", textAlign: "center" }}
        >
          {cat.name}
        </Typography>
      </Box>
    ))}
  </Box>
)

export default CategoryList