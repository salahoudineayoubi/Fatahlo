import React from "react";
import { Box, Typography, TextField, Button, Select, MenuItem, Paper } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";

type CollectionProductsProps = {
  value: string[]; // tableau d'IDs produits ou objets selon ton besoin
  onChange: (products: string[]) => void;
};

const CollectionProducts: React.FC<CollectionProductsProps> = ({ value, onChange }) => (
  <Box>
    <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 2 }}>
      Produits
    </Typography>
    <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
      <TextField
        placeholder="Rechercher produits"
        size="small"
        InputProps={{ startAdornment: <SearchIcon fontSize="small" sx={{ mr: 1 }} /> }}
        sx={{ flex: 1 }}
      />
      <Button variant="outlined" startIcon={<AddIcon />} size="small">
        Parcourir
      </Button>
      <Select size="small" defaultValue="best" sx={{ minWidth: 160 }}>
        <MenuItem value="best">Trier : Meilleures ventes</MenuItem>
        <MenuItem value="recent">Trier : Plus récents</MenuItem>
      </Select>
    </Box>
    {value.length === 0 ? (
      <Paper sx={{ p: 3, textAlign: "center", bgcolor: "background.default" }}>
        <Box sx={{ mb: 1 }}>
          <img src="/icons/collection.svg" alt="" width={32} height={32} />
        </Box>
        <Typography color="text.secondary">
          Il n’y a aucun produit dans cette collection.<br />
          Recherchez ou parcourez pour ajouter des produits.
        </Typography>
      </Paper>
    ) : (
      <Paper sx={{ p: 2, mt: 2 }}>
        {/* Affiche ici la liste des produits sélectionnés */}
        {value.map((productId) => (
          <Typography key={productId}>{productId}</Typography>
        ))}
      </Paper>
    )}
  </Box>
);

export default CollectionProducts;