import React from "react"
import {
  Box,
  Typography,
  TextField,
  Checkbox,
  FormControlLabel,
  InputAdornment,
  MenuItem,
  Select,
  GridLegacy as Grid,
  IconButton
} from "@mui/material"
import SearchIcon from '@mui/icons-material/Search'
import HelpOutlineIcon from '@mui/icons-material/HelpOutline'
import { countries } from "@constants/deliverCountry"

export default function Delivery() {
  const [country, setCountry] = React.useState('US')
  const [state, setState] = React.useState('Alabama')

  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 600, mb: 2 }}>
        Delivery
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Select
            fullWidth
            value={country}
            onChange={e => setCountry(e.target.value)}
            displayEmpty
            sx={{ bgcolor: '#fff', borderRadius: 2 }}
            inputProps={{ 'aria-label': 'Country/Region' }}
          >
            <MenuItem value="" disabled>
              Country/Region
            </MenuItem>
            {countries.map((option) => (
              <MenuItem key={option.code} value={option.code}>
                {option.label}
              </MenuItem>
            ))}
          </Select>
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField fullWidth label="First name" variant="outlined" sx={{ bgcolor: '#fff', borderRadius: 2 }} />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField fullWidth label="Last name" variant="outlined" sx={{ bgcolor: '#fff', borderRadius: 2 }} />
        </Grid>
        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Address"
            variant="outlined"
            sx={{ bgcolor: '#fff', borderRadius: 2 }}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton edge="end" tabIndex={-1}>
                    <SearchIcon />
                  </IconButton>
                </InputAdornment>
              )
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField fullWidth label="Apartment, suite, etc. (optional)" variant="outlined" sx={{ bgcolor: '#fff', borderRadius: 2 }} />
        </Grid>
        <Grid item xs={12} sm={4}>
          <TextField fullWidth label="City" variant="outlined" sx={{ bgcolor: '#fff', borderRadius: 2 }} />
        </Grid>
        <Grid item xs={12} sm={4}>
          <Select
            fullWidth
            value={state}
            onChange={e => setState(e.target.value)}
            displayEmpty
            sx={{ bgcolor: '#fff', borderRadius: 2 }}
            inputProps={{ 'aria-label': 'State' }}
          >
            <MenuItem value="" disabled>
              State
            </MenuItem>
            <MenuItem value="Alabama">Alabama</MenuItem>
            <MenuItem value="Alaska">Alaska</MenuItem>
            <MenuItem value="Arizona">Arizona</MenuItem>
            {/* Ajoute d'autres états si besoin */}
          </Select>
        </Grid>
        <Grid item xs={12} sm={4}>
          <TextField fullWidth label="ZIP code" variant="outlined" sx={{ bgcolor: '#fff', borderRadius: 2 }} />
        </Grid>
        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Phone"
            variant="outlined"
            sx={{ bgcolor: '#fff', borderRadius: 2 }}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <HelpOutlineIcon />
                </InputAdornment>
              )
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <FormControlLabel
            control={<Checkbox />}
            label={<Typography sx={{ fontWeight: 500, fontSize: 18 }}>Text me with news and offers</Typography>}
            sx={{ mt: 1 }}
          />
        </Grid>
      </Grid>
    </Box>
  )
}
