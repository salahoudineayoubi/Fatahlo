import React from "react"
import { Box, Typography, Checkbox, FormControlLabel, TextField, Select as MuiSelect, MenuItem, IconButton, Tooltip, Button, Collapse } from "@mui/material"
import HelpOutlineIcon from '@mui/icons-material/HelpOutline'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import Select from 'react-select'
import countriesData from 'world-countries'

const countryOptions = countriesData.map(c => ({ value: c.cca2, label: c.name.common }))

type ExpeditionProps = {
  value: {
    isPhysical: boolean
    weight: string
    weightUnit: string
    showCustoms: boolean
    country: { value: string; label: string } | null
    shCode: string
  }
  onChange: (value: any) => void
}

export default function Expedition({ value, onChange }: ExpeditionProps) {
  return (
    <Box sx={{ bgcolor: 'background.paper', borderRadius: 3, p: 3, maxWidth: 700, mx: 'auto', mt: 2, boxShadow: 0, border: '1px solid', borderColor: 'divider' }}>
      <Typography variant="h5" fontWeight={600} mb={2}>Expédition</Typography>
      <FormControlLabel
        control={<Checkbox checked={value.isPhysical} onChange={e => onChange({ ...value, isPhysical: e.target.checked })} />}
        label={<Typography fontSize={18}>Ceci est un produit physique</Typography>}
        sx={{ mb: 2, ml: 0 }}
      />
      {value.isPhysical && (
        <>
          <Box mb={2}>
            <Box display="flex" alignItems="center" mb={0.5}>
              <Typography fontWeight={500}>Emballage</Typography>
              <Tooltip title="Informations sur l'emballage">
                <IconButton size="small" sx={{ ml: 0.5 }}>
                  <HelpOutlineIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            </Box>
            <Box sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2, p: 1, display: 'flex', alignItems: 'center', bgcolor: 'background.default' }}>
              <LockOutlinedIcon sx={{ mr: 1, color: 'text.secondary' }} fontSize="small" />
              <Box flex={1}>
                <Typography fontSize={15}>Par défaut de la boutique</Typography>
                <Typography fontSize={13} color="text.secondary">Exemple de colis - 22 × 13,7 × 4,2 cm, 0 kg</Typography>
              </Box>
              <ExpandMoreIcon color="disabled" />
            </Box>
          </Box>
          <Box mb={2}>
            <Typography fontWeight={500} mb={0.5}>Poids du produit</Typography>
            <Box display="flex" alignItems="center" gap={1}>
              <TextField
                size="small"
                value={value.weight}
                onChange={e => onChange({ ...value, weight: e.target.value })}
                placeholder="0,0"
                sx={{ width: 120 }}
                inputProps={{ inputMode: 'decimal' }}
              />
              <MuiSelect
                size="small"
                value={value.weightUnit}
                onChange={e => onChange({ ...value, weightUnit: e.target.value })}
                sx={{ minWidth: 70 }}
              >
                <MenuItem value="kg">kg</MenuItem>
                <MenuItem value="g">g</MenuItem>
                <MenuItem value="lb">lb</MenuItem>
              </MuiSelect>
            </Box>
          </Box>
          <Button
            startIcon={<AddCircleOutlineIcon />}
            variant="text"
            sx={{ color: 'text.secondary', fontWeight: 500, pl: 0, mb: 1 }}
            onClick={() => onChange({ ...value, showCustoms: !value.showCustoms })}
          >
            Ajouter les informations douanières
          </Button>
          <Collapse in={value.showCustoms}>
            <Box mt={2}>
              <Box display="flex" alignItems="center" mb={0.5}>
                <Typography fontWeight={500}>Pays/Région d'origine</Typography>
                <Tooltip title="Pays ou région d'origine du produit">
                  <IconButton size="small" sx={{ ml: 0.5 }}>
                    <HelpOutlineIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              </Box>
              <Select
                options={countryOptions}
                value={value.country}
                onChange={v => onChange({ ...value, country: v })}
                placeholder="Sélectionner un pays"
                isClearable
                styles={{ container: base => ({ ...base, marginBottom: 16 }) }}
              />
              <Box display="flex" alignItems="center" mb={0.5}>
                <Typography fontWeight={500}>Code du Système harmonisé (SH)</Typography>
                <Tooltip title="Code SH à 6 chiffres ou recherche par mot-clé">
                  <IconButton size="small" sx={{ ml: 0.5 }}>
                    <HelpOutlineIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              </Box>
              <TextField
                fullWidth
                size="small"
                value={value.shCode}
                onChange={e => onChange({ ...value, shCode: e.target.value })}
                placeholder="Saisir un code à 6 chiffres ou rechercher par mot-clé"
              />
            </Box>
          </Collapse>
        </>
      )}
    </Box>
  )
}