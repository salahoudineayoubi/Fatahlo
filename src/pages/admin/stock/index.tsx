import React from "react";
import { Box, Typography, Paper, Button } from "@mui/material";
import EmptyState from "@components/empty_state";
import { useShop } from "@contexts/page_contexts/shop_context/"; // <-- Ajout de l'import du contexte

const StockPage: React.FC = () => {
  const { products, setProducts, collections, setCollections } = useShop(); // <-- Utilisation du contexte

  return (
    <Box sx={{ bgcolor: "background.default", minHeight: "100vh", p: { xs: 2, md: 4 } }}>
      <Typography variant="h6" fontWeight={700} sx={{ mb: 3, display: 'flex', alignItems: 'center' }}>
        <span style={{ marginRight: 8 }}>🏠</span> Stock
      </Typography>
      <Paper sx={{ p: 6, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <img src="/images/stock_empty.png" alt="empty stock" style={{ width: 120, height: 120, marginBottom: 16, opacity: 0.8 }} />
        <Typography variant="h6" fontWeight={700} sx={{ mb: 1, mt: 2 }}>
          Suivez votre stock
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3, textAlign: 'center', maxWidth: 400 }}>
          Lorsque vous activez le suivi des stocks pour vos produits, vous pouvez consulter et ajuster leurs quantités en stock ici.
        </Typography>
        <Button
          variant="contained"
          color="primary"
          sx={{ fontWeight: 600, px: 4 }}
          href="/admin/products/new_product"
        >
          Accéder aux produits
        </Button>
      </Paper>
    </Box>
  );
};

export default StockPage;