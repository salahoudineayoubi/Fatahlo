import React from "react";
import { Box, Typography, Card, CardContent, IconButton } from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { useQuery } from "@apollo/client";
import { GET_CJ_PRODUCTS } from "../../api/apollo/endpoints/cj/products";
import LoadingScreen from "@components/loading_screen";
import { useNavigate } from "react-router-dom";

const AllProductsPage = () => {
  const { data, loading, error } = useQuery(GET_CJ_PRODUCTS, {
    variables: { pageNum: 1, pageSize: 20 }
  });
  const [favorites, setFavorites] = React.useState<string[]>([]);
  const toggleFavorite = (id: string) =>
    setFavorites((favs) =>
      favs.includes(id) ? favs.filter((f) => f !== id) : [...favs, id]
    );
  const products = data?.cjProducts?.list || [];
  const navigate = useNavigate();

  return (
    <LoadingScreen loading={loading}>
      <Box sx={{ minHeight: "100vh", width: "100vw", display: "flex", flexDirection: "column", bgcolor: "#fafbfc" }}>
        <Box sx={{ flex: 1, width: "100%", minWidth: 0, pt: 2, pb: 0 }}>
          <Box sx={{ mb: { xs: 3, md: 5 } }}>
            <Typography
              variant="h4"
              align="center"
              sx={{ fontWeight: 700, mb: 4 }}
            >
              All Products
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
              {products.map((product: any) => (
                <Card
                  key={product.pid}
                  onClick={() => navigate(`/details-products/details/${product.pid}`)}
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
                    src={product.productImage}
                    alt={product.productNameEn || product.productName}
                    sx={{
                      width: "100%",
                      height: 170,
                      objectFit: "cover",
                      borderRadius: 2,
                      mb: 1,
                      bgcolor: "#f5f5f5"
                    }}
                  />
                  <IconButton
                    onClick={e => {
                      e.stopPropagation();
                      toggleFavorite(product.pid);
                    }}
                    sx={{ alignSelf: "flex-end", m: 0.5, p: 0.5 }}
                  >
                    {favorites.includes(product.pid) ? (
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
                      {product.productNameEn || product.productName}
                    </Typography>
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{ mb: 0.5, fontSize: 12 }}
                    >
                      {product.categoryName}
                    </Typography>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mb: 1, fontSize: 12 }}
                    >
                      SKU: {product.productSku}
                    </Typography>
                    <Typography
                      variant="body2"
                      color="text.primary"
                      sx={{ fontWeight: 700 }}
                    >
                      {product.sellPrice ? `${product.sellPrice} $` : ""}
                    </Typography>
                  </CardContent>
                </Card>
              ))}
            </Box>
          </Box>
        </Box>
      </Box>
    </LoadingScreen>
  );
};
export default AllProductsPage;