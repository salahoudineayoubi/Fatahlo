import React from "react";
import { Box, Typography, IconButton, TextField, InputAdornment, Divider, useTheme } from "@mui/material";
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';

type ApercuProps = {
  value: { title: string; desc: string; url: string };
  onChange: (value: { title: string; desc: string; url: string }) => void;
};

const baseUrl = "https://mjgybc-gt.myshopify.com/products/";

const Apercu: React.FC<ApercuProps> = ({ value, onChange }) => {
  const theme = useTheme();
  const [editing, setEditing] = React.useState(false);

  return (
    <Box sx={{ bgcolor: theme.palette.background.paper, borderRadius: 3, width: '100%', border: '1px solid', borderColor: theme.palette.divider, p: 2, maxWidth: 600, mx: 'auto' }}>
      <Box display="flex" alignItems="start" justifyContent="space-between">
        <Box>
          <Typography fontWeight={600} mb={0.5}>Aperçu sur les moteurs de recherche</Typography>
          <Typography fontSize={15} color="text.secondary">
            Ajoutez un titre et une description pour voir comment ce produit pourrait apparaître dans un aperçu sur les moteurs de recherche
          </Typography>
        </Box>
        {!editing && (
          <IconButton onClick={() => setEditing(true)} size="small" sx={{ mt: 0.5 }}>
            <EditOutlinedIcon fontSize="small" />
          </IconButton>
        )}
      </Box>
      {editing && (
        <Box mt={2}>
          <Divider sx={{ mb: 2 }} />
          <Typography fontWeight={500} mb={0.5}>Titre de la page</Typography>
          <TextField
            fullWidth
            size="small"
            value={value.title}
            onChange={e => onChange({ ...value, title: e.target.value })}
            inputProps={{ maxLength: 70 }}
            placeholder="Titre de la page"
            sx={{ mb: 0.5 }}
          />
          <Typography fontSize={13} color="text.secondary" mb={2}>{value.title.length} sur 70 caractères utilisés</Typography>
          <Typography fontWeight={500} mb={0.5}>Méta-description</Typography>
          <TextField
            fullWidth
            size="small"
            multiline
            minRows={2}
            value={value.desc}
            onChange={e => onChange({ ...value, desc: e.target.value })}
            inputProps={{ maxLength: 160 }}
            placeholder="Méta-description"
            sx={{ mb: 0.5 }}
          />
          <Typography fontSize={13} color="text.secondary" mb={2}>{value.desc.length} sur 160 caractères utilisés</Typography>
          <Typography fontWeight={500} mb={0.5}>Ancre d’URL</Typography>
          <TextField
            fullWidth
            size="small"
            value={value.url}
            onChange={e => onChange({ ...value, url: e.target.value })}
            InputProps={{
              startAdornment: <InputAdornment position="start">/</InputAdornment>
            }}
            sx={{ mb: 0.5 }}
          />
          <Typography fontSize={13} color="text.secondary" mb={1}>{baseUrl}{value.url.replace(/^\/+/, "")}</Typography>
        </Box>
      )}
    </Box>
  );
};

export default Apercu;