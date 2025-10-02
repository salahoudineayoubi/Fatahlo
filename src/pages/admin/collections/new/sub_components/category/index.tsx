
import React from "react";
import { Box, Typography, FormControl, InputLabel, Select, MenuItem } from "@mui/material";
const categories = [
  "Habillement femme",
  "Habillement homme",
  "Enfant",
  "Textile",
  "Fer",
  "matière première",
];

type CategoryProps = {
  value: string;
  onChange: (value: string) => void;
};

const Category: React.FC<CategoryProps> = ({ value, onChange }) => (
  <Box>
    <Typography variant="subtitle2" sx={{ mb: 1 }}>
      Catégorie
    </Typography>
    <FormControl fullWidth size="small">
      <InputLabel>Choisir une catégorie de produits</InputLabel>
      <Select
        value={value}
        label="Choisir une catégorie de produits"
        onChange={e => onChange(e.target.value as string)}
      >
        {categories.map((cat) => (
          <MenuItem key={cat} value={cat}>{cat}</MenuItem>
        ))}
      </Select>
    </FormControl>
    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
      Détermine les taux de taxation et ajoute des champs méta pour améliorer la recherche, les filtres et les ventes multicanaux
    </Typography>
  </Box>
);

export default Category;