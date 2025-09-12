import React, { useState } from "react";
import { Box, Typography, Button, useTheme, Paper } from "@mui/material";
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import InfoProduct from "./sub_components/info_product";
import Tarification from "./sub_components/tarification";
import Stock from "./sub_components/stock";
import Expedition from "./sub_components/expédition";
import Variantes from "./sub_components/variant";
import Apercu from "./sub_components/aperçu";
import ProductOrganisation from "./sub_components/product_organisation";
import ThemeModel from "./sub_components/modèle_de_thème";
import { useShop } from "@contexts/page_contexts/shop_context"; // <-- Ajout de l'import du contexte

export default function AddProductPage() {
  const theme = useTheme();
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const { products, setProducts, collections, setCollections } = useShop(); // <-- Utilisation du contexte

  const handleSave = () => {
    setSaving(true);
    // TODO: envoyer à l'API
    setTimeout(() => {
      setSaving(false);
      setSaved(true);
    }, 1500);
  };

  const handleCancel = () => {
    // TODO: logique d'annulation (ex: navigation ou reset)
  };

  return (
    <Box sx={{ p: { xs: 2, sm: 6 }, maxWidth: 900, mx: 'auto' }}>
      {/* Barre de statut façon nav en haut, couleurs du thème */}
      <Box sx={{ bgcolor: theme.palette.background.paper, color: theme.palette.text.primary, p: 1, borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3, border: '1px solid', borderColor: theme.palette.divider }}>
        <Box display="flex" alignItems="center" gap={1}>
          <InfoOutlinedIcon fontSize="small" />
          <Typography fontSize={15}>Produit non enregistré</Typography>
        </Box>
        <Box display="flex" gap={1}>
          <Button variant="text" sx={{ color: theme.palette.text.secondary, fontWeight: 500 }} onClick={handleCancel}>Annuler</Button>
          <Button variant="contained" color="primary" disabled={saving} sx={{ fontWeight: 500 }} onClick={handleSave}>Enregistrer</Button>
        </Box>
      </Box>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" fontWeight={700} mb={3} color="text.primary">
          Ajouter un produit
        </Typography>
        <InfoProduct />
        <Tarification />
        <Stock />
        <Expedition />
        <Variantes />
        <Apercu />
        <ProductOrganisation />
        <ThemeModel />
        {/* Bouton enregistrer en bas */}
        <Box display="flex" justifyContent="flex-end" mt={4}>
          <Button variant="contained" color="primary" disabled={saving} sx={{ fontWeight: 500, minWidth: 140 }} onClick={handleSave}>
            Enregistrer
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}