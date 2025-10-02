import React from "react";
import { Box, Typography, Checkbox, FormControlLabel, Divider, TextField } from "@mui/material";

type StockValue = {
  trackQty: boolean;
  qty: number;
  allowOutOfStock: boolean;
  hasSku: boolean;
  sku?: string;
};

type StockProps = {
  value: StockValue;
  onChange: (value: StockValue) => void;
};

const Stock: React.FC<StockProps> = ({ value, onChange }) => (
  <Box>
    <Typography variant="subtitle2" fontWeight={600} mb={2}>Stock</Typography>
    <FormControlLabel
      control={<Checkbox checked={value.trackQty} onChange={e => onChange({ ...value, trackQty: e.target.checked })} />}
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
        value={value.qty}
        onChange={e => onChange({ ...value, qty: Number(e.target.value) })}
        sx={{ width: 120 }}
      />
    </Box>
    <FormControlLabel
      control={<Checkbox checked={value.allowOutOfStock} onChange={e => onChange({ ...value, allowOutOfStock: e.target.checked })} />}
      label={<Typography fontSize={15}>Continuer à vendre en cas de rupture de stock</Typography>}
      sx={{ mb: 1, ml: 0 }}
    />
    <FormControlLabel
      control={<Checkbox checked={value.hasSku} onChange={e => onChange({ ...value, hasSku: e.target.checked })} />}
      label={<Typography fontSize={15}>Ce produit a un SKU ou un code-barres</Typography>}
      sx={{ ml: 0 }}
    />
  </Box>
);

export default Stock;