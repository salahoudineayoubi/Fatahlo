import React, { useState } from "react";
import { Box, Typography, FormControl, InputLabel, Select, MenuItem } from "@mui/material";

const categories = [
  "Habillement femme",
  "Habillement homme",
  "Enfant",
  "Textile",
  "Fer",
  "matière première",
];

const Category: React.FC = () => {
  const [category, setCategory] = useState("");

  return (
    <Box>
      <Typography variant="subtitle2" sx={{ mb: 1 }}>
        Catégorie
      </Typography>
      <FormControl fullWidth size="small">
        <InputLabel>Choisir une catégorie de produits</InputLabel>
        <Select
          value={category}
          label="Choisir une catégorie de produits"
          onChange={e => setCategory(e.target.value)}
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
};

export default Category;
