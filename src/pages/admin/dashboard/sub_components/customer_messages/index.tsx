import React from "react";
import { Box, Typography, Paper } from "@mui/material";

// Fake messages pour l'exemple
const messages = [
  { id: 1, name: "Alice", message: "Livraison rapide, merci !" },
  { id: 2, name: "Bob", message: "Produit conforme à la description." },
  { id: 3, name: "Chloé", message: "Service client très réactif !" },
];

const CustomerMessages: React.FC = () => {
  return (
    <Box sx={{ mb: 2 }}>
      <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
        Derniers avis clients
      </Typography>
      {messages.map((msg) => (
        <Paper key={msg.id} sx={{ p: 2, mb: 1 }}>
          <Typography variant="subtitle2">{msg.name}</Typography>
          <Typography variant="body2" color="text.secondary">
            {msg.message}
          </Typography>
        </Paper>
      ))}
    </Box>
  );
};

export default CustomerMessages;