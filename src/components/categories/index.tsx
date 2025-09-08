import React from "react"
import { Box, Typography, Stack } from "@mui/material"

type Category = {
  id: number
  name: string
  image: string
}

interface CategoryListProps {
  categories: Category[]
}

const CategoryList: React.FC<CategoryListProps> = ({ categories }) => (
  <Box sx={{ width: "100%", py: 4 }}>
    <Stack
      direction="row"
      spacing={4}
      justifyContent="center"
      alignItems="flex-start"
      flexWrap="wrap"
    >
      {categories.map((cat) => (
        <Box
          key={cat.id}
          sx={{
            width: 200,
            height: 200,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            p: 2,
            mb: 3,
            borderRadius: 3,
            background: "#fff",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            transition: "transform 0.3s ease, box-shadow 0.3s ease",
            cursor: "pointer",
            "&:hover": {
              transform: "translateY(-8px)",
              boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
            },
          }}
        >
          <Box
            component="img"
            src={cat.image}
            alt={cat.name}
            sx={{
              width: 120,
              height: 120,
              objectFit: "contain",
              mb: 2,
              borderRadius: "50%",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              transition: "transform 0.3s ease",
              "&:hover": {
                transform: "scale(1.1)",
              },
            }}
          />
          <Typography
            variant="h6"
            align="center"
            sx={{
              fontWeight: 600,
            }}
          >
            {cat.name}
          </Typography>
        </Box>
      ))}
    </Stack>
  </Box>
)

export default CategoryList
