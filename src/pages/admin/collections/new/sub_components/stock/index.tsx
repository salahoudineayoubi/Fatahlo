import React, { useState } from "react";
import { Box, Typography, Checkbox, FormControlLabel, Divider, TextField } from "@mui/material";

const Stock: React.FC = () => {
  const [trackQty, setTrackQty] = useState(true);
  const [qty, setQty] = useState(0);
  const [allowOutOfStock, setAllowOutOfStock] = useState(false);
  const [hasSku, setHasSku] = useState(false);

  return (
    <Box>
      <Typography variant="subtitle2" fontWeight={600} mb={2}>Stock</Typography>
      <FormControlLabel
        control={<Checkbox checked={trackQty} onChange={e => setTrackQty(e.target.checked)} />}
        label={<Typography fontSize={16}>Suivre la quantité</Typography>}
        sx={{ mb: 2, ml: 0 }}
      />
      <Typography fontWeight={500} mb={0.5}>Quantité</Typography>
      <Divider sx={{ my: 1 }} />
      <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
        <Typography sx={{ minWidth: 100 }}>Stationsplein</Typography>
        <TextField
          size="small"
          type="number"
          value={qty}
          onChange={e => setQty(Number(e.target.value))}
          sx={{ width: 120 }}
        />
      </Box>
      <FormControlLabel
        control={<Checkbox checked={allowOutOfStock} onChange={e => setAllowOutOfStock(e.target.checked)} />}
        label={<Typography fontSize={15}>Continuer à vendre en cas de rupture de stock</Typography>}
        sx={{ mb: 1, ml: 0 }}
      />
      <FormControlLabel
        control={<Checkbox checked={hasSku} onChange={e => setHasSku(e.target.checked)} />}
        label={<Typography fontSize={15}>Ce produit a un SKU ou un code-barres</Typography>}
        sx={{ ml: 0 }}
      />
    </Box>
  );
};

export default Stock;
