import React, { useState } from "react"
import {
  Box,
  Typography,
  TextField,
  Checkbox,
  FormControlLabel,
  Radio,
  RadioGroup,
  FormControl,
  FormLabel,
  GridLegacy as Grid,
  InputAdornment,
  IconButton,
  Paper,
  Divider,
  Button
} from "@mui/material"
import LockIcon from '@mui/icons-material/Lock'
import HelpOutlineIcon from '@mui/icons-material/HelpOutline'

const cardIcons = [
  { src: "https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png", alt: "Visa" },
  { src: "https://upload.wikimedia.org/wikipedia/commons/0/04/Mastercard-logo.png", alt: "Mastercard" },
  { src: "https://upload.wikimedia.org/wikipedia/commons/3/30/American_Express_logo_%282018%29.svg", alt: "Amex" },
]
export default function Payment() {
  const [method, setMethod] = useState('card')
  const [remember, setRemember] = useState(false)
  const [billingSame, setBillingSame] = useState(true)
  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 600, mb: 0.5 }}>Payment</Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>All transactions are secure and encrypted.</Typography>
      <Paper variant="outlined" sx={{ p: 0, mb: 4, borderRadius: 2, overflow: 'hidden' }}>
        <RadioGroup value={method} onChange={e => setMethod(e.target.value)}>
          {/* Credit card option */}
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', bgcolor: method === 'card' ? '#f6f6f6' : '#fff', px: 2, py: 1.5, borderBottom: '1px solid #ccc' }}>
            <FormControlLabel
              value="card"
              control={<Radio />}
              label={<Typography variant="body1" sx={{ fontWeight: 500 }}>Credit card</Typography>}
              sx={{ m: 0 }}
            />
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              {cardIcons.map(icon => (
                <Box key={icon.alt} component="img" src={icon.src} alt={icon.alt} sx={{ height: 24, width: 'auto', bgcolor: '#fff', borderRadius: 1 }} />
              ))}
              <Box sx={{ fontWeight: 600, fontSize: 16, px: 1, bgcolor: '#e0e0e0', borderRadius: 1 }}>+5</Box>
            </Box>
          </Box>
          {/* Card form */}
          {method === 'card' && (
            <Box sx={{ bgcolor: '#f6f6f6', px: 2, pt: 2, pb: 1 }}>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Card number"
                    variant="outlined"
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <LockIcon fontSize="small" />
                        </InputAdornment>
                      )
                    }}
                    sx={{ bgcolor: '#fff', borderRadius: 2 }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Expiration date (MM / YY)" variant="outlined" sx={{ bgcolor: '#fff', borderRadius: 2 }} />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Security code"
                    variant="outlined"
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <HelpOutlineIcon fontSize="small" />
                        </InputAdornment>
                      )
                    }}
                    sx={{ bgcolor: '#fff', borderRadius: 2 }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField fullWidth label="Name on card" variant="outlined" sx={{ bgcolor: '#fff', borderRadius: 2 }} />
                </Grid>
                <Grid item xs={12}>
                  <FormControlLabel
                    control={<Checkbox checked={billingSame} onChange={e => setBillingSame(e.target.checked)} />}
                    label={<Typography sx={{ fontWeight: 500 }}>Use shipping address as billing address</Typography>}
                  />
                </Grid>
              </Grid>
            </Box>
          )}
          {/* Klarna option */}
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 2, py: 1.5 }}>
            <FormControlLabel
              value="klarna"
              control={<Radio />}
              label={<Typography variant="body1" sx={{ fontWeight: 500 }}>Klarna - Flexible payments</Typography>}
              sx={{ m: 0 }}
            />
            <Box sx={{ bgcolor: '#ffb6d9', color: '#222', fontWeight: 700, fontSize: 15, px: 2, py: 0.5, borderRadius: 1 }}>
              Klarna
            </Box>
          </Box>
        </RadioGroup>
      </Paper>
      {/* Remember me */}
      <Typography variant="h6" sx={{ fontWeight: 500, mb: 1 }}>Remember me</Typography>
      <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, mb: 2 }}>
        <FormControlLabel
          control={<Checkbox checked={remember} onChange={e => setRemember(e.target.checked)} />}
          label={<Typography>Save my information for a faster checkout</Typography>}
        />
      </Paper>
      <Box sx={{ display: 'flex', alignItems: 'center', color: 'text.secondary', fontSize: 15, mt: 1 }}>
        <LockIcon sx={{ fontSize: 18, mr: 1 }} /> Secure and encrypted
      </Box>
    </Box>
  )
}
