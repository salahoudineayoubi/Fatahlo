import React from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  CardMedia,
  IconButton,
  Button,
} from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { products } from "@utils/fake";
import useTranslate from "@hooks/use_translate";

export default function Favoris() {
  const t = useTranslate();
  // On garde les 3 premiers produits comme favoris fake
  const favoris = products.slice(0, 3);

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h6" sx={{ mb: 3, fontWeight: 700 }}>
        ❤️ {t.translate("my_favorites", "Mes favoris")}
      </Typography>

      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        {favoris.map((prod) => (
          <Card
            key={prod.id}
            sx={{
              flex: "1 1 calc(33% - 16px)",
              maxWidth: 220,
              borderRadius: 3,
              boxShadow: 3,
              transition: "transform 0.2s, box-shadow 0.2s",
              "&:hover": {
                transform: "translateY(-4px)",
                boxShadow: 6,
              },
            }}
          >
            <Box sx={{ position: "relative" }}>
              <CardMedia
                component="img"
                height="100"
                image={prod.images[0]}
                alt={prod.name}
                sx={{
                  objectFit: "cover",
                  borderTopLeftRadius: 12,
                  borderTopRightRadius: 12,
                }}
              />
              <IconButton
                sx={{
                  position: "absolute",
                  top: 6,
                  right: 6,
                  bgcolor: "white",
                  "&:hover": { bgcolor: "error.light" },
                }}
                size="small"
              >
                <FavoriteIcon color="error" fontSize="small" />
              </IconButton>
            </Box>

            <CardContent sx={{ p: 2 }}>
              <Typography
                variant="subtitle2"
                fontWeight={600}
                noWrap
                sx={{ mb: 0.5 }}
              >
                {prod.name}
              </Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ fontSize: 12, mb: 1 }}
              >
                {t.translate("category", prod.category)} •{" "}
                {t.translate("color", prod.color)} •{" "}
                {t.translate("size", prod.size)}
              </Typography>
              <Typography
                variant="body2"
                color="primary"
                fontWeight={700}
              >
                {prod.price} €
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>

      <Box sx={{ mt: 3, textAlign: "center" }}>
        <Button
          variant="outlined"
          color="primary"
          size="small"
          sx={{ borderRadius: 2, textTransform: "none" }}
        >
          {t.translate("see_all", "Voir tout")}
        </Button>
      </Box>
    </Box>
  );
}
