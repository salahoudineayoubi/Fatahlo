import React from "react";
import { Box, Typography, TextField } from "@mui/material";

const CollectionTitle: React.FC = () => (
  <Box>
    <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
      Home page
    </Typography>
    <TextField
      label="Titre"
      value="Home page"
      fullWidth
      sx={{ mb: 2 }}
      size="small"
    />
    <TextField
      label="Description"
      multiline
      minRows={4}
      fullWidth
      placeholder="Décrivez cette collection"
      size="small"
    />
  </Box>
);

export default CollectionTitle;