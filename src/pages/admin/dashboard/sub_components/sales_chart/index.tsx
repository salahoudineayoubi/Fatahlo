import React from "react";
import { Box, Typography } from "@mui/material";
// Utilise un chart simple, ici un placeholder (remplace par un vrai chart lib si besoin)
const fakeData = [1200, 1800, 900, 2000, 1500, 2200, 1700];

const SalesChart: React.FC = () => {
  return (
    <Box sx={{ mb: 2, p: 2, bgcolor: "background.paper", borderRadius: 3 }}>
      <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
        Évolution des ventes (7 derniers jours)
      </Typography>
      {/* Remplace ce qui suit par un vrai graphique (ex: Recharts, Chart.js, etc.) */}
      <Box sx={{ display: "flex", alignItems: "flex-end", height: 100, gap: 1 }}>
        {fakeData.map((v, i) => (
          <Box
            key={i}
            sx={{
              width: 20,
              height: v / 25,
              bgcolor: "primary.main",
              borderRadius: 1,
              transition: "height 0.3s",
            }}
            title={`${v} €`}
          />
        ))}
      </Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", mt: 1 }}>
        {["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"].map((d) => (
          <Typography key={d} variant="caption" color="text.secondary">
            {d}
          </Typography>
        ))}
      </Box>
    </Box>
  );
};

export default SalesChart;