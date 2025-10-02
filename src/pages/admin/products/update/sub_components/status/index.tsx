import React, { useState } from "react";
import { Box, Typography, Select, MenuItem } from "@mui/material";

export default function Status() {
  const [status, setStatus] = useState("Actif");
  return (
    <Box>
      <Typography fontWeight={500} mb={1}>Statut</Typography>
      <Select
        fullWidth
        size="small"
        value={status}
        onChange={e => setStatus(e.target.value)}
        sx={{ bgcolor: '#fafafa', borderRadius: 2 }}
      >
        <MenuItem value="Actif">Actif</MenuItem>
        <MenuItem value="Brouillon">Brouillon</MenuItem>
      </Select>
    </Box>
  );
}
