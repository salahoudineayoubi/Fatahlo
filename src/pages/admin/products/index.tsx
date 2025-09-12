import React from "react";
import { Box, Button, Typography, useTheme } from "@mui/material";
import AddIcon from '@mui/icons-material/Add';
import DownloadIcon from '@mui/icons-material/Download';
import { Link } from "react-router-dom";

export default function ProductsPage() {
  const theme = useTheme();
  return (
    <Box sx={{ p: { xs: 2, sm: 6 }, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}>
      <Box>
        <Typography variant="h5" fontWeight={700} mb={1} color="text.primary">Ajouter vos produits</Typography>
        <Typography mb={3} color="text.secondary">
          Commencez par ajouter à votre boutique les produits que vos clients vont adorer.
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            component={Link}
            to="/admin/products/new_product"
            variant="contained"
            color="primary"
            startIcon={<AddIcon />}
            sx={{ boxShadow: 0 }}
          >
            Ajouter un produit
          </Button>
          <Button
            variant="outlined"
            color="primary"
            startIcon={<DownloadIcon />}
          >
            Importer
          </Button>
        </Box>
      </Box>
      <Box sx={{ width: { xs: '100%', sm: 220 }, mt: { xs: 4, sm: 0 }, display: 'flex', justifyContent: { xs: 'center', sm: 'flex-end' }, bgcolor: 'background.paper', borderRadius: 2, p: 2, minHeight: 120 }}>
        {/* Placez ici votre image SVG si besoin, en respectant le thème */}
      </Box>
    </Box>
  );
}
