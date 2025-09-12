import React from "react";
import { Box, Typography, Alert } from "@mui/material";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import { products } from "@utils/fake";

const StockAlerts: React.FC = () => {
  const lowStock = products.filter((p) => p.stock !== undefined && p.stock <= 5);

  if (lowStock.length === 0) return null;

  return (
    <Box sx={{ mb: 2 }}>
      <Typography variant="h6" sx={{ mb: 1, fontWeight: 700 }}>
        Alertes stock
      </Typography>
      {lowStock.map((prod) => (
        <Alert key={prod.id} severity="warning" icon={<WarningAmberIcon />}>
          {prod.name} : plus que {prod.stock} en stock !
        </Alert>
      ))}
    </Box>
  );
};

export default StockAlerts;