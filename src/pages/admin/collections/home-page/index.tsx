import React from "react";
import { Box, Paper, Button } from "@mui/material";
import CollectionTitle from "./sub_components/collection_title";
import CollectionProducts from "./sub_components/collection_products";
import CollectionSeoPreview from "./sub_components/collection_seo_preview";
import ImageUpload from "./sub_components/image";

const HomePageCollection: React.FC = () => {
  return (
    <Box sx={{ p: { xs: 2, md: 4 }, maxWidth: 700, mx: "auto" }}>
      <Paper sx={{ p: 3, mb: 3 }}>
        <CollectionTitle />
      </Paper>
      <Paper sx={{ p: 3, mb: 3 }}>
        <ImageUpload />
      </Paper>
      <Paper sx={{ p: 3, mb: 3 }}>
        <CollectionProducts />
      </Paper>
      <Paper sx={{ p: 3, mb: 3 }}>
        <CollectionSeoPreview />
      </Paper>
      <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 3 }}>
        <Button variant="contained" color="primary">
          Enregistrer
        </Button>
      </Box>
    </Box>
  );
};

export default HomePageCollection;