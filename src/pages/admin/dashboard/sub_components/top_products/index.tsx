import React from "react";
import { Box, Typography, useTheme } from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import { products } from "@utils/fake";

const TopProducts: React.FC = () => {
  const theme = useTheme();
  const topProducts = [...products]
    .sort((a, b) => (b.sales || 0) - (a.sales || 0))
    .slice(0, 3);

  return (
    <Box sx={{ bgcolor: theme.palette.background.paper, borderRadius: 3, p: 2 }}>
      <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
        <StarIcon color="warning" sx={{ mr: 1 }} />
        Top produits
      </Typography>
      {topProducts.map((prod) => (
        <Box key={prod.id} sx={{ mb: 1 }}>
          <Typography variant="subtitle2">{prod.name}</Typography>
          <Typography variant="caption" color="text.secondary">
            {prod.sales} ventes
          </Typography>
        </Box>
      ))}
    </Box>
  );
};

export default TopProducts;