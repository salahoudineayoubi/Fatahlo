import React, { useState } from "react";
import { Box, Typography, FormControl, Select, MenuItem } from "@mui/material";

const ThemeModel: React.FC = () => {
  const [model, setModel] = useState("default");

  return (
    <Box sx={{ mb: 2 }}>
      <Typography variant="subtitle2" sx={{ mb: 1 }}>
        Modèle de thème
      </Typography>
      <FormControl fullWidth size="small">
        <Select
          value={model}
          onChange={e => setModel(e.target.value)}
        >
          <MenuItem value="default">Modèle par défaut : Collection</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
};

export default ThemeModel;