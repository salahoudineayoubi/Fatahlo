import React from "react";
import { Box, Paper, Button } from "@mui/material";
import Description from "./sub_components/description";
import SupportsMultimedias from "./sub_components/supports_multimédias";
import Category from "./sub_components/category";
import Tarification from "./sub_components/tarification";
import Stock from "./sub_components/stock";
import Expedition from "./sub_components/expédition";
import Variantes from "./sub_components/variant";
import Apercu from "./sub_components/aperçu";
import ProductOrganisation from "./sub_components/product_organisation";
import ThemeModel from "./sub_components/modèle_de_thème";
import { useShop } from "@contexts/page_contexts/shop_context"; 

const NewCollection: React.FC = () => {
  const { products, setProducts, collections, setCollections } = useShop(); 

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, maxWidth: 700, mx: "auto" }}>
      <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
        <img src="/icons/collection.svg" alt="icon" width={20} height={20} style={{ marginRight: 8 }} />
        <span style={{ fontWeight: 600, fontSize: 20 }}>Ajouter un produit</span>
      </Box>
      <Paper sx={{ p: 3, mb: 3 }}>
        <Description />
        <SupportsMultimedias />
        <Category />
        <Tarification />
        <Stock />
        <Expedition />
        <Variantes />
        <Apercu />
        <ProductOrganisation />
        <ThemeModel />
        <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 4 }}>
          <Button variant="contained" color="primary" sx={{ fontWeight: 500, minWidth: 140 }}>
            Enregistrer
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default NewCollection;