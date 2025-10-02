import React from "react";
import { Box, Typography, TextField } from "@mui/material";

type CollectionTitleProps = {
  value: { name: string; description: string }
  onChange: (value: { name: string; description: string }) => void
}

const CollectionTitle: React.FC<CollectionTitleProps> = ({ value, onChange }) => (
  <Box>
    <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
      {value.name || "Nouvelle collection"}
    </Typography>
    <TextField
      label="Titre"
      value={value.name}
      onChange={e => onChange({ ...value, name: e.target.value })}
      fullWidth
      sx={{ mb: 2 }}
      size="small"
    />
    <TextField
      label="Description"
      multiline
      minRows={4}
      fullWidth
      value={value.description}
      onChange={e => onChange({ ...value, description: e.target.value })}
      placeholder="Décrivez cette collection"
      size="small"
    />
  </Box>
);

export default CollectionTitle;