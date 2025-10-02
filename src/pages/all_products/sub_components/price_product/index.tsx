import React from "react";
import { Stack, Typography, Chip } from "@mui/material";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";

interface ProductPriceProps {
  price?: number;
  comparePrice?: number;
  showNewBadge?: boolean;
}

const ProductPrice: React.FC<ProductPriceProps> = ({
  price,
  comparePrice,
  showNewBadge = true,
}) => (
  <>
    <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
      <Typography
        variant="subtitle1"
        fontWeight={700}
        color="primary"
        sx={{ fontSize: 16 }}
      >
        {price ? `${price} €` : "—"}
      </Typography>
      {comparePrice && comparePrice > (price ?? 0) && (
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            textDecoration: "line-through",
            fontSize: 14,
          }}
        >
          {comparePrice} €
        </Typography>
      )}
      {comparePrice && comparePrice > (price ?? 0) && (
        <Chip
          icon={<LocalOfferIcon sx={{ fontSize: 16 }} />}
          label="Promo"
          color="error"
          size="small"
          sx={{
            borderRadius: "8px",
            fontWeight: 600,
            fontSize: 12,
            px: 1,
            ml: 1,
          }}
        />
      )}
    </Stack>
    {showNewBadge && (
      <Chip
        label="NEW"
        color="primary"
        size="small"
        sx={{
          width: 44,
          height: 22,
          fontWeight: 700,
          fontSize: 12,
          borderRadius: "6px",
          mb: 0.5,
          mt: 0.5,
          background: "#e3f2fd",
          color: "#1976d2",
        }}
      />
    )}
  </>
);

// Ce composant n'affiche que le prix, comparePrice, badge promo et badge NEW.
// Rien à modifier ici.
export default ProductPrice;
