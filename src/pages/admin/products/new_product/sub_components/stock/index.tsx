import React, { useState } from "react";
import { Box, Typography, Checkbox, FormControlLabel, TextField, Divider } from "@mui/material";

export default function Stock() {
  const [trackQty, setTrackQty] = useState(true);
  const [qty, setQty] = useState(0);
  const [continueSelling, setContinueSelling] = useState(false);
  const [hasSku, setHasSku] = useState(false);

  return (
    <Box sx={{ bgcolor: 'background.paper', borderRadius: 3, p: 3, maxWidth: 800, mx: 'auto', mt: 2, boxShadow: 0, border: '1px solid', borderColor: 'divider' }}>
      <Typography variant="h5" fontWeight={600} mb={2}>Stock</Typography>
      <FormControlLabel
        control={<Checkbox checked={trackQty} onChange={e => setTrackQty(e.target.checked)} />}
        label={<Typography fontSize={18}>Suivre la quantité</Typography>}
        sx={{ mb: 3, ml: 0 }}
      />
      <Typography fontWeight={600} mb={1}>Quantité</Typography>
      <Divider sx={{ mb: 2 }} />
      <Box display="flex" alignItems="center" justifyContent="space-between" mb={3}>
        <Typography fontSize={18}>Stationsplein</Typography>
        <TextField
          size="small"
          type="number"
          value={qty}
          onChange={e => setQty(Number(e.target.value))}
          sx={{ width: 120 }}
          inputProps={{ min: 0, style: { textAlign: 'center', fontSize: 18 } }}
        />
      </Box>
      <FormControlLabel
        control={<Checkbox checked={continueSelling} onChange={e => setContinueSelling(e.target.checked)} />}
        label={<Typography fontSize={18}>Continuer à vendre en cas de rupture de stock</Typography>}
        sx={{ display: 'block', mb: 1, ml: 0 }}
      />
      <FormControlLabel
        control={<Checkbox checked={hasSku} onChange={e => setHasSku(e.target.checked)} />}
        label={<Typography fontSize={18}>Ce produit a un SKU ou un code-barres</Typography>}
        sx={{ display: 'block', ml: 0 }}
      />
    </Box>
  );
}
