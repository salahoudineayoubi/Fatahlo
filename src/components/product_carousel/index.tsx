import React from "react"
import {
  Box,
  useMediaQuery,
  useTheme,
  Typography,
} from "@mui/material"
import { Link } from "react-router-dom" // Ajout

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

  return (
    <Box
      sx={{
        width: "100%",
        overflow: "visible",
        py: 2,
      }}
    >
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr 1fr",
            sm: "1fr 1fr 1fr",
            md: "1fr 1fr 1fr 1fr",
            lg: "repeat(5, 1fr)",
          },
          gap: { xs: 2, sm: 3, md: 4 },
          justifyItems: "center",
        }}
      >
        {products.slice(0, 8).map((product) => (
          <Link
            key={product.id}
            to={`/product/${product.id}`}
            style={{ textDecoration: "none", color: "inherit", width: "100%" }}
          >
            <Box
              sx={{
                width: { xs: "95%", sm: 180, md: 210, lg: 220 },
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
                cursor: "pointer",
                transition: "box-shadow 0.2s",
                "&:hover": {
                  boxShadow: 3,
                },
              }}
            >
              <Box
                component="img"
                src={product.image}
                alt={product.name}
                sx={{
                  width: "100%",
                  height: { xs: 160, sm: 180, md: 220 },
                  objectFit: "cover",
                  mb: 1.5,
                  background: "#fff",
                  borderRadius: 2,
                  boxShadow: 1,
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
          </Link>
        ))}
      </Box>
    </Box>
  )
}

export default ProductCarousel