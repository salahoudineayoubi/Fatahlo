import React, { useState } from "react";
import { Box, Paper, Button } from "@mui/material";
import CollectionTitle from "./sub_components/collection_title";
import CollectionProducts from "./sub_components/collection_products";
import CollectionSeoPreview from "./sub_components/collection_seo_preview";
import ImageUpload from "./sub_components/image";
import { useMutation } from "@apollo/client";
import { UPDATE_COLLECTION } from "../../../../api/apollo/endpoints/collections"

type CollectionState = {
  id: string;
  name: string;
  description: string;
  image: string | null;
  products: string[];
  seo: { title: string; desc: string; url: string };
};

const HomePageCollection: React.FC = () => {
  const [collection, setCollection] = useState<CollectionState>({
    id: "home-page",
    name: "",
    description: "",
    image: null,
    products: [],
    seo: { title: "", desc: "", url: "" }
  });

  const [updateCollection, { loading, error }] = useMutation(UPDATE_COLLECTION);

  const handleSave = async () => {
    await updateCollection({
      variables: {
        id: collection.id,
        name: collection.name,
        description: collection.description,
        // Ajoute d'autres champs si ton endpoint les accepte
      }
    });
    // Ajoute ici une notification ou une redirection si besoin
  };

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, maxWidth: 700, mx: "auto" }}>
      <Paper sx={{ p: 3, mb: 3 }}>
        <CollectionTitle
          value={{ name: collection.name, description: collection.description }}
          onChange={v => setCollection(c => ({ ...c, ...v }))}
        />
      </Paper>
      <Paper sx={{ p: 3, mb: 3 }}>
        <ImageUpload
          value={collection.image}
          onChange={image => setCollection(c => ({ ...c, image }))}
        />
      </Paper>
      <Paper sx={{ p: 3, mb: 3 }}>
        <CollectionProducts
          value={collection.products}
          onChange={products => setCollection(c => ({ ...c, products }))}
        />
      </Paper>
      <Paper sx={{ p: 3, mb: 3 }}>
        <CollectionSeoPreview value={collection.seo} />
      </Paper>
      <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 3 }}>
        <Button
          variant="contained"
          color="primary"
          onClick={handleSave}
          disabled={loading}
        >
          Enregistrer
        </Button>
      </Box>
      {error && <Box color="error.main" mt={2}>{error.message}</Box>}
    </Box>
  );
};

export default HomePageCollection;