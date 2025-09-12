import React from "react";
import { Box, Typography, useTheme, Alert } from "@mui/material";
import BoltIcon from "@mui/icons-material/Bolt";

const TipsOrAlerts: React.FC = () => {
  const theme = useTheme();
  return (
    <Box sx={{ bgcolor: theme.palette.background.paper, borderRadius: 3, p: 2 }}>
      <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
        Conseils & Alertes
      </Typography>
      <Alert icon={<BoltIcon />} severity="info" sx={{ mb: 1 }}>
        Astuce : automatisez vos commandes via l’API fournisseur pour gagner du temps !
      </Alert>
      <Alert severity="warning">
        Attention : 2 produits sont bientôt en rupture de stock.
      </Alert>
    </Box>
  );
};

export default TipsOrAlerts;