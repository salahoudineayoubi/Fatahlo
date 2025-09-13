import React from "react"
import { Box, Typography, Card, CardMedia, CardContent, Button, useMediaQuery, useTheme } from "@mui/material"
import { Link } from "react-router-dom"
import { products } from "@utils/fake"

const suggestions = products.slice(0, 5)

const YouMayAlsoLike: React.FC = () => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"))

  return (
    <Box>
      <Typography variant="h5" align="center" sx={{ mb: 3, letterSpacing: 2 }}>
        YOU MAY ALSO LIKE
      </Typography>
      <Box
        sx={{
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          gap: 3,
          overflowX: isMobile ? "visible" : "auto",
          justifyContent: "center",
          alignItems: isMobile ? "center" : "flex-start",
          pb: 2,
        }}
      >
        {suggestions.map((item) => (
          <Card key={item.id} sx={{ minWidth: 200, maxWidth: 220, width: "100%", flex: isMobile ? "unset" : "0 0 auto", boxShadow: 2 }}>
            <Link to={`/product/${item.id}`} style={{ textDecoration: "none", color: "inherit" }}>
              <CardMedia
                component="img"
                height="180"
                image={Array.isArray(item.images) ? item.images[0] : item.images}
                alt={item.name}
              />
              <CardContent>
                <Typography variant="subtitle1" fontWeight={600} noWrap>
                  {item.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  ${item.price}
                </Typography>
                <Button
                  variant="outlined"
                  color="primary"
                  size="small"
                  sx={{ mt: 1, width: "100%" }}
                >
                  Voir le produit
                </Button>
              </CardContent>
            </Link>
          </Card>
        ))}
      </Box>
    </Box>
  )
}

export default YouMayAlsoLike