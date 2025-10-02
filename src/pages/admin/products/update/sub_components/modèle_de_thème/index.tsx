import React from "react";
import { Box, Typography, FormControl, Select, MenuItem } from "@mui/material";

type ThemeModelProps = {
  value: string
  onChange: (value: string) => void
}

const ThemeModel: React.FC<ThemeModelProps> = ({ value, onChange }) => {
  return (
    <Box sx={{ mb: 2 }}>
      <Typography variant="subtitle2" sx={{ mb: 1 }}>
        Modèle de thème
      </Typography>
      <FormControl fullWidth size="small">
        <Select
          value={value}
          onChange={e => onChange(e.target.value)}
        >
          <MenuItem value="default">Modèle par défaut : Collection</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
};

export default ThemeModel;