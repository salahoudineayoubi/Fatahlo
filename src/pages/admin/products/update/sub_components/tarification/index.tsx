import React from "react"
import { Box, Typography, TextField, InputAdornment, Checkbox, FormControlLabel, Button, Tooltip, IconButton } from "@mui/material"
import HelpOutlineIcon from '@mui/icons-material/HelpOutline'
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline'

type TarificationProps = {
  price: number
  comparePrice: number
  taxed: boolean
  cost: number
  onChange: (field: string, value: any) => void
}

export default function Tarification({ price, comparePrice, taxed, cost, onChange }: TarificationProps) {
  return (
    <Box sx={{ bgcolor: 'background.paper', borderRadius: 3, p: 3, maxWidth: 800, mx: 'auto', mt: 2, boxShadow: 0, border: '1px solid', borderColor: 'divider' }}>
      <Typography variant="h5" fontWeight={600} mb={2}>Tarification</Typography>
      <Box display="flex" gap={3} mb={2}>
        <Box flex={1}>
          <Typography fontWeight={500} mb={0.5}>Prix</Typography>
          <TextField
            fullWidth
            size="small"
            value={price}
            onChange={e => onChange("price", parseFloat(e.target.value) || 0)}
            InputProps={{
              endAdornment: <InputAdornment position="end">€</InputAdornment>,
              inputMode: 'decimal',
            }}
            placeholder="0,00"
            type="number"
          />
        </Box>
        <Box flex={1}>
          <Typography fontWeight={500} mb={0.5}>Prix avant réduction</Typography>
          <TextField
            fullWidth
            size="small"
            value={comparePrice}
            onChange={e => onChange("comparePrice", parseFloat(e.target.value) || 0)}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  €
                  <Tooltip title="Qu'est-ce que c'est ?">
                    <IconButton size="small" sx={{ ml: 0.5 }}>
                      <HelpOutlineIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </InputAdornment>
              ),
              inputMode: 'decimal',
            }}
            placeholder="0,00"
            type="number"
          />
        </Box>
      </Box>
      <FormControlLabel
        control={<Checkbox checked={taxed} onChange={e => onChange("taxed", e.target.checked)} />}
        label={<Typography fontSize={18}>Facturer la taxe sur ce produit</Typography>}
        sx={{ mb: 1, ml: 0 }}
      />
      <Box mb={3}>
        <Button
          startIcon={<AddCircleOutlineIcon />}
          disabled
          sx={{ color: 'text.disabled', fontWeight: 500, pl: 0 }}
        >
          Ajouter un prix unitaire
        </Button>
      </Box>
      <Typography fontWeight={500} mb={0.5}>Coût par article</Typography>
      <TextField
        fullWidth
        size="small"
        value={cost}
        onChange={e => onChange("cost", parseFloat(e.target.value) || 0)}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <Tooltip title="Qu'est-ce que c'est ?">
                <IconButton size="small">
                  <HelpOutlineIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            </InputAdornment>
          ),
          inputMode: 'decimal',
        }}
        placeholder="0,00"
        sx={{ mt: 1, maxWidth: 400 }}
        type="number"
      />
    </Box>
  )
}