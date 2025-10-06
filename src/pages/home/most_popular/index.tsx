import React from "react"
import { Box, Typography, Card, CardContent, IconButton } from "@mui/material"
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder"
import FavoriteIcon from "@mui/icons-material/Favorite"
import { useQuery } from "@apollo/client"
import { GET_CJ_PRODUCTS } from "../../../api/apollo/endpoints/cj/products"
import LoadingScreen from "@components/loading_screen"
import { useNavigate } from "react-router-dom"

const getCurrentLang = () => navigator.language.startsWith("en") ? "en" : "fr"

type Product = {
  id: string
  name: string
  image: string
  price: string
  category: string
  sku: string
}

const MostPopular: React.FC = () => {
  const lang = getCurrentLang()
  const { data, loading, error } = useQuery(GET_CJ_PRODUCTS, {
    variables: { pageNum: 1, pageSize: 20 }
  });
  const [favorites, setFavorites] = React.useState<string[]>([]);
  const navigate = useNavigate();
  const toggleFavorite = (id: string) =>
    setFavorites((favs) =>
      favs.includes(id) ? favs.filter((f) => f !== id) : [...favs, id]
    );

  const products: Product[] = (data?.cjProducts?.list || []).map((p: any) => ({
    id: p.pid,
    name: lang === "en" ? p.productNameEn || p.productName : p.productName,
    image: p.productImage,
    price: p.sellPrice ? `${p.sellPrice} $` : "",
    category: p.categoryName,
    sku: p.productSku,
  }));

  return (
    <LoadingScreen loading={loading}>
      <Box sx={{ width: "100%", py: 4 }}>
        <Typography
          variant="h4"
          align="center"
          sx={{ fontWeight: 700, mb: 3, letterSpacing: 1 }}
        >
          MOST POPULAR
        </Typography>
        {error && (
          <Typography align="center" color="error">
            {error.message}
          </Typography>
        )}
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            flexWrap: "wrap",
            justifyContent: "flex-start",
            alignItems: "flex-start",
            gap: 2,
          }}
        >
          {products.map((product: Product) => (
            <Card
              key={product.id}
              onClick={() => navigate(`/details-products/details/${product.id}`)}
              sx={{
                width: 220,
                height: "100%",
                minWidth: 0,
                maxWidth: "90vw",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-end",
                backgroundColor: "transparent",
                boxShadow: "none",
                border: "1px solid #e0e0e0",
                p: 1,
                cursor: "pointer",
              }}
            >
              <Box
                component="img"
                src={product.image}
                alt={product.name}
                sx={{
                  width: "100%",
                  height: 140,
                  objectFit: "cover",
                  borderRadius: 2,
                  mb: 1,
                  bgcolor: "#f5f5f5"
                }}
              />
              <IconButton
                onClick={e => {
                  e.stopPropagation();
                  toggleFavorite(product.id);
                }}
                sx={{ alignSelf: "flex-end", m: 0.5, p: 0.5 }}
              >
                {favorites.includes(product.id) ? (
                  <FavoriteIcon color="error" fontSize="small" />
                ) : (
                  <FavoriteBorderIcon fontSize="small" />
                )}
              </IconButton>
              <CardContent sx={{ width: "100%", pt: 0.5, pb: "8px", px: "8px" }}>
                <Typography
                  variant="subtitle1"
                  fontWeight={700}
                  sx={{ mb: 0.5, fontSize: 15 }}
                >
                  {product.name}
                </Typography>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ mb: 0.5, fontSize: 12 }}
                >
                  {product.category}
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 1, fontSize: 12 }}
                >
                  SKU: {product.sku}
                </Typography>
                <Typography
                  variant="body2"
                  color="text.primary"
                  sx={{ fontWeight: 700 }}
                >
                  {product.price}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>
    </LoadingScreen>
  )
}

export default MostPopular