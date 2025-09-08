import React from "react"
import {
  Box,
  useMediaQuery,
  useTheme,
  Typography,
  Stack,
} from "@mui/material"

type Product = {
  id: number
  name: string
  image: string
  price: string
}

interface ProductCarouselProps {
  products: Product[]
}

const ProductCarousel: React.FC<ProductCarouselProps> = ({ products }) => {
  const theme = useTheme()
  const isXs = useMediaQuery(theme.breakpoints.down("sm"))
  const isMd = useMediaQuery(theme.breakpoints.between("sm", "md"))

  // nombre de colonnes responsive
  const itemsPerRow = isXs ? 1 : isMd ? 2 : 5

  return (
    <Box
      sx={{
        width: "100%",
        overflow: "visible",
        py: 2,
      }}
    >
      <Stack
        direction="row"
        spacing={4}
        justifyContent="center"
        alignItems="flex-start"
        flexWrap="wrap"
      >
        {products.slice(0, 8).map((product) => (
          <Box
            key={product.id}
            sx={{
              width: isXs ? "90vw" : isMd ? 220 : 220,
              maxWidth: 260,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              background: "none",
              boxShadow: "none",
              border: "none",
              p: 0,
              m: 0,
              mb: 2,
            }}
          >
            <Box
              component="img"
              src={product.image}
              alt={product.name}
              sx={{
                width: "100%",
                height: { xs: 190, md: 190 },
                objectFit: "contain",
                mb: 1.5,
                background: "#fff",
                borderRadius: 0,
                boxShadow: "none",
              }}
            />
            <Typography
              variant="body1"
              fontWeight={400}
              align="center"
              sx={{
                mb: 0.5,
                border: "none",
                background: "none",
                px: 0,
              }}
            >
              {product.name}
            </Typography>
            <Typography
              variant="body2"
              color="text.primary"
              align="center"
              fontWeight={400}
              sx={{
                border: "none",
                background: "none",
                px: 0,
              }}
            >
              {product.price}
            </Typography>
          </Box>
        ))}
      </Stack>
    </Box>
  )
}

export default ProductCarousel