import React from "react";
import { Box, Typography, Card, CardContent, Chip, IconButton } from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import { useQuery } from "@apollo/client";
import { GET_PRODUCTS } from "../../api/apollo/endpoints/products";
import ProductImage from "./sub_components/images";
import ProductPrice from "./sub_components/price_product";

const AllProductsPage = () => {
  const { data, loading, error } = useQuery(GET_PRODUCTS);
  const [favorites, setFavorites] = React.useState<string[]>([]);
  const toggleFavorite = (id: string) =>
    setFavorites((favs) =>
      favs.includes(id) ? favs.filter((f) => f !== id) : [...favs, id]
    );

  return (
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
          {loading && <Typography align="center">Chargement...</Typography>}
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
            {data?.products?.map((product: any) => (
              <Card
                key={product._id}
                sx={{
                  width: 220,
                  height: "100%", // Hauteur réduite du card
                  minWidth: 0,
                  maxWidth: "90vw",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-end",
                    backgroundColor: "transparent",
                      boxShadow: "none",              // pas d’ombre
  border: "1px solid #e0e0e0",    // bordure fine et claire
  p: 1,
                 
                }}
              >
                <ProductImage images={product.images} title={product.title} />
                <IconButton
                  onClick={() => toggleFavorite(product._id)}
                  sx={{ alignSelf: "flex-end", m: 0.5, p: 0.5 }}
                >
                  {favorites.includes(product._id) ? (
                    <FavoriteIcon color="error" fontSize="small" />
                  ) : (
                    <FavoriteBorderIcon fontSize="small" />
                  )}
                </IconButton>
                {product.comparePrice && product.comparePrice > product.price && (
                  <Chip
                    icon={<LocalOfferIcon sx={{ fontSize: 14 }} />}
                    label="Promo"
                    color="error"
                    size="small"
                    sx={{ alignSelf: "flex-end", mr: 1, mb: 0.5, fontSize: 12, height: 22 }}
                  />
                )}
                <CardContent sx={{ width: "100%", pt: 0.5, pb: "8px", px: "8px" }}>
                  <Typography
                    variant="subtitle1"
                    fontWeight={700}
                    sx={{ mb: 0.5, fontSize: 15 }}
                  >
                    {product.title}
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
                    {product.description.replace(/<[^>]+>/g, "")}
                  </Typography>
                  <ProductPrice
                    price={product.price}
                    comparePrice={product.comparePrice}
                    showNewBadge={true}
                  />
                </CardContent>
              </Card>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default AllProductsPage;