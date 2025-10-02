import React from "react";
import { Box, Typography, TextField, InputAdornment, IconButton, Checkbox, List, ListItem, ListItemIcon, ListItemText, Paper } from "@mui/material";
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import SearchIcon from '@mui/icons-material/Search';

type ProductOrganisationValue = {
  type: string;
  supplier: string;
  collections: string[];
  tags: string;
};

type ProductOrganisationProps = {
  value: ProductOrganisationValue;
  collectionsList: string[];
  onChange: (value: ProductOrganisationValue) => void;
};

const ProductOrganisation: React.FC<ProductOrganisationProps> = ({ value, collectionsList, onChange }) => {
  const [collectionsSearch, setCollectionsSearch] = React.useState("");
  const [collectionsOpen, setCollectionsOpen] = React.useState(false);

  const handleCollectionToggle = (name: string) => {
    onChange({
      ...value,
      collections: value.collections.includes(name)
        ? value.collections.filter(c => c !== name)
        : [...value.collections, name]
    });
  };

  return (
    <Box sx={{ bgcolor: 'background.paper', borderRadius: 3, p: 2, maxWidth: 600, mx: 'auto', mt: 2, boxShadow: 0, border: '1px solid', borderColor: 'divider' }}>
      <Box display="flex" alignItems="center" mb={1}>
        <Typography fontWeight={600}>Organisation du produit</Typography>
        <IconButton size="small" sx={{ ml: 0.5 }}>
          <HelpOutlineIcon fontSize="small" />
        </IconButton>
      </Box>
      <Typography fontWeight={500} mb={0.5}>Type</Typography>
      <TextField
        fullWidth
        size="small"
        value={value.type}
        onChange={e => onChange({ ...value, type: e.target.value })}
        sx={{ mb: 2 }}
      />
      <Typography fontWeight={500} mb={0.5}>Fournisseur</Typography>
      <TextField
        fullWidth
        size="small"
        value={value.supplier}
        onChange={e => onChange({ ...value, supplier: e.target.value })}
        sx={{ mb: 2 }}
      />
      <Typography fontWeight={500} mb={0.5}>Collections</Typography>
      <Box sx={{ position: 'relative', mb: 2 }}>
        <TextField
          fullWidth
          size="small"
          value={collectionsSearch}
          onChange={e => setCollectionsSearch(e.target.value)}
          onFocus={() => setCollectionsOpen(true)}
          onBlur={() => setTimeout(() => setCollectionsOpen(false), 200)}
          placeholder=""
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            )
          }}
        />
        {collectionsOpen && (
          <Paper sx={{ position: 'absolute', left: 0, right: 0, zIndex: 10, mt: 0.5 }}>
            <List dense disablePadding>
              <ListItem component="a" href="/admin/collections" sx={{ py: 1, textDecoration: 'none', color: 'inherit' }}>
                <ListItemIcon sx={{ minWidth: 32 }}>
                  <AddCircleOutlineIcon fontSize="small" />
                </ListItemIcon>
                <ListItemText primary="Ajouter une nouvelle collection" primaryTypographyProps={{ fontSize: 15 }} />
              </ListItem>
              {collectionsList.filter(c => c.toLowerCase().includes(collectionsSearch.toLowerCase())).map(name => (
                <ListItem key={name} component="button" onClick={() => handleCollectionToggle(name)} sx={{ py: 1 }}>
                  <ListItemIcon sx={{ minWidth: 32 }}>
                    <Checkbox edge="start" checked={value.collections.includes(name)} tabIndex={-1} disableRipple />
                  </ListItemIcon>
                  <ListItemText primary={name} primaryTypographyProps={{ fontSize: 15 }} />
                </ListItem>
              ))}
            </List>
          </Paper>
        )}
      </Box>
      <Typography fontWeight={500} mb={0.5}>Balises</Typography>
      <TextField
        fullWidth
        size="small"
        value={value.tags}
        onChange={e => onChange({ ...value, tags: e.target.value })}
      />
    </Box>
  );
};

export default ProductOrganisation;