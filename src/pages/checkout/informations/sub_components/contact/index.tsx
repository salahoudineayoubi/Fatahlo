import React from "react"
import { Box, Typography, TextField, Checkbox, FormControlLabel, Link, GridLegacy as Grid } from "@mui/material"

export default function Contact() {
  return (
    <Box>
      <Grid container alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
        <Grid item xs={8} minWidth={0}>
          <Typography variant="h4" sx={{ fontWeight: 600, fontSize: { xs: 24, sm: 28 }, wordBreak: 'break-word', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            Contact
          </Typography>
        </Grid>
        <Grid item xs={4} minWidth={0} sx={{ textAlign: { xs: 'right', sm: 'right' } }}>
          <Link href="#" underline="hover" sx={{ fontWeight: 500, fontSize: { xs: 16, sm: 20 }, wordBreak: 'break-word', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            Sign in
          </Link>
        </Grid>
      </Grid>
      <TextField
        fullWidth
        label="Email"
        variant="outlined"
        sx={{ mb: 2, bgcolor: '#fff', borderRadius: 2 }}
        InputLabelProps={{ sx: { fontSize: { xs: 16, sm: 20 } } }}
      />
      <FormControlLabel
        control={<Checkbox />}
        label={<Typography sx={{ fontWeight: 500, fontSize: { xs: 16, sm: 20 } }}>Email me with news and offers</Typography>}
        sx={{ mt: 1 }}
      />
    </Box>
  )
}
