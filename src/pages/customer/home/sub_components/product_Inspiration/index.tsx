import React from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Button,
} from "@mui/material";
import { products } from "@utils/fake";
import useTranslate from "@hooks/use_translate";

export default function ProductInspiration() {
  const t = useTranslate();
  // On prend les 8 premiers produits comme inspiration
  const inspiration = products.slice(0, 8);

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
        {t.translate("product_inspiration", "Trouvez de l'inspiration pour vos produits")}
      </Typography>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "repeat(4, 1fr)" },
          gap: 2,
        }}
      >
        {inspiration.map((prod) => (
          <Card
            key={prod.id}
            sx={{
              borderRadius: 3,
              boxShadow: 2,
              transition: "transform 0.2s, box-shadow 0.2s",
              "&:hover": {
                transform: "translateY(-4px)",
                boxShadow: 6,
              },
              display: "flex",
              flexDirection: "column",
              minHeight: 320,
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
            <CardContent sx={{ flex: 1 }}>
              <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 0.5 }}>
                {prod.name}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                {prod.category} • {prod.color} • {prod.size}
              </Typography>
              <Typography variant="body2" fontWeight={700} sx={{ mb: 0.5 }}>
                {prod.price} FCFA
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Quantité minimum: 1 pièce
              </Typography>
              {/* Ajoute d'autres infos mock si besoin */}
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
          {t.translate("see_more", "Voir plus")}
        </Button>
      </Box>
    </Box>
  );
}
