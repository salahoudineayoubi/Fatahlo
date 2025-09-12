import React from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Button,
} from "@mui/material";
import HistoryIcon from "@mui/icons-material/History";
import { products } from "@utils/fake";
import useTranslate from "@hooks/use_translate";

export default function NavigationHistoriq() {
  const t = useTranslate();
  // On garde les 3 produits comme historique fake
  const historiques = products.slice(4, 7);

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h6" sx={{ mb: 3, fontWeight: 700, display: "flex", alignItems: "center" }}>
        <HistoryIcon sx={{ mr: 1, color: "primary.main" }} />
        {t.translate("recently_viewed", "Récemment consultés")}
      </Typography>

      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        {historiques.map((prod) => (
          <Card
            key={prod.id}
            sx={{
              flex: "1 1 calc(33% - 16px)",
              maxWidth: 220,
              borderRadius: 3,
              boxShadow: 2,
              transition: "transform 0.2s, box-shadow 0.2s",
              "&:hover": {
                transform: "translateY(-4px)",
                boxShadow: 5,
              },
            }}
          >
            <CardMedia
              component="img"
              height="120"
              image={prod.images[0]}
              alt={prod.name}
              sx={{
                objectFit: "cover",
                borderTopLeftRadius: 12,
                borderTopRightRadius: 12,
              }}
            />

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
                sx={{ mb: 1 }}
              >
                {prod.price} €
              </Typography>

              {/* Bouton revoir */}
              <Button
                size="small"
                variant="outlined"
                color="primary"
                sx={{ borderRadius: 2, textTransform: "none" }}
              >
                {t.translate("see_again", "Revoir")}
              </Button>
            </CardContent>
          </Card>
        ))}
      </Box>

      {/* Lien voir tout */}
      <Box sx={{ mt: 3, textAlign: "center" }}>
        <Button
          variant="contained"
          color="primary"
          size="small"
          sx={{ borderRadius: 2, textTransform: "none" }}
        >
          {t.translate("see_all_history", "Voir tout l’historique")}
        </Button>
      </Box>
    </Box>
  );
}
