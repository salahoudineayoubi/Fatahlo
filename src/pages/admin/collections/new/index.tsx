import React, { useState } from "react";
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
import { useMutation } from "@apollo/client";
import { CREATE_PRODUCT } from "../../../../api/apollo/endpoints/products"; // adapte le chemin si besoin

type StockValue = {
  trackQty: boolean;
  qty: number;
  allowOutOfStock: boolean;
  hasSku: boolean;
  sku: string;
};

type ExpeditionValue = {
  isPhysical: boolean;
  weight: string;
  weightUnit: string;
  showCustoms: boolean;
  country: { value: string; label: string } | null;
  shCode: string;
};

type ApercuValue = {
  title: string;
  desc: string;
  url: string;
};

type ProductOrganisationValue = {
  type: string;
  supplier: string;
  collections: string[];
  tags: string;
};

type Variant = { name: string; value: string; editing?: boolean };

type ProductForm = {
  title: string;
  description: string;
  price: number | string;
  comparePrice: number | string;
  taxed: boolean;
  cost: number | string;
  stock: StockValue;
  images: (string | File)[];
  category: string;
  variants: Variant[];
  collections: string[];
  expedition: ExpeditionValue;
  apercu: ApercuValue;
  productOrganisation: ProductOrganisationValue;
  theme: string;
};

const initialForm: ProductForm = {
  title: "",
  description: "",
  price: 0,
  comparePrice: 0,
  taxed: false,
  cost: 0,
  stock: { trackQty: false, qty: 0, allowOutOfStock: false, hasSku: false, sku: "" },
  images: [],
  category: "",
  variants: [],
  collections: [],
  expedition: {
    isPhysical: true,
    weight: "",
    weightUnit: "kg",
    showCustoms: false,
    country: null,
    shCode: ""
  },
  apercu: {
    title: "",
    desc: "",
    url: ""
  },
  productOrganisation: {
    type: "",
    supplier: "",
    collections: [],
    tags: ""
  },
  theme: "default"
};

const NewCollection: React.FC = () => {
  const { setProducts } = useShop();
  const [form, setForm] = useState<ProductForm>(initialForm);

  const [createProduct, { loading, error }] = useMutation(CREATE_PRODUCT);

  const handleSave = async () => {
    await createProduct({ variables: form });
    // Optionnel : setProducts(prev => [...prev, ...]);
  };

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, maxWidth: 700, mx: "auto" }}>
      <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
        <img src="/icons/collection.svg" alt="icon" width={20} height={20} style={{ marginRight: 8 }} />
        <span style={{ fontWeight: 600, fontSize: 20 }}>Ajouter un produit</span>
      </Box>
      <Paper sx={{ p: 3, mb: 3 }}>
        <Description
          title={form.title}
          description={form.description}
          onChange={(field, value) => setForm(f => ({ ...f, [field]: value }))}
        />
        <SupportsMultimedias
          value={form.images}
          onChange={images => setForm(f => ({ ...f, images }))}
        />
        <Category
          value={form.category}
          onChange={cat => setForm(f => ({ ...f, category: cat }))}
        />
        <Tarification
          price={form.price}
          comparePrice={form.comparePrice}
          taxed={form.taxed}
          cost={form.cost}
          onChange={(field, value) => setForm(f => ({ ...f, [field]: value }))}
        />
     <Stock
  value={form.stock}
  onChange={stock => setForm(f => ({
    ...f,
    stock: { ...stock, sku: stock.sku ?? "" } 
  }))}
/>
        <Expedition
          value={form.expedition}
          onChange={expedition => setForm(f => ({ ...f, expedition }))}
        />
        <Variantes
          value={form.variants}
          onChange={variants => setForm(f => ({ ...f, variants }))}
        />
        <Apercu
          value={form.apercu}
          onChange={apercu => setForm(f => ({ ...f, apercu }))}
        />
        <ProductOrganisation
          value={form.productOrganisation}
          collectionsList={["Home page"]}
          onChange={v => setForm(f => ({ ...f, productOrganisation: v }))}
        />
        <ThemeModel
          value={form.theme}
          onChange={theme => setForm(f => ({ ...f, theme }))}
        />
        <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 4 }}>
          <Button
            variant="contained"
            color="primary"
            sx={{ fontWeight: 500, minWidth: 140 }}
            onClick={handleSave}
            disabled={loading}
          >
            Enregistrer
          </Button>
        </Box>
        {error && <Box color="error.main" mt={2}>{error.message}</Box>}
      </Paper>
    </Box>
  );
};

export default NewCollection;