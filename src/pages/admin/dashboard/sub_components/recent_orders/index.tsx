import React from "react";
import { Box, Typography, useTheme } from "@mui/material";
import { commandesMock } from "@utils/fake";

const RecentOrders: React.FC = () => {
  const theme = useTheme();
  const recent = commandesMock.slice(0, 3);

  return (
    <Box sx={{ bgcolor: theme.palette.background.paper, borderRadius: 3, p: 2 }}>
      <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
        Commandes récentes
      </Typography>
      {recent.map((order) => (
        <Box key={order.id} sx={{ mb: 1 }}>
          <Typography variant="subtitle2">#{order.id} - {order.status}</Typography>
          <Typography variant="caption" color="text.secondary">
            {order.date} • {order.total} €
          </Typography>
        </Box>
      ))}
    </Box>
  );
};

export default RecentOrders;