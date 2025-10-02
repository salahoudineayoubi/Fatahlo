import React, { useState, useEffect } from "react"
import { Box, Typography, Button, useTheme, Paper } from "@mui/material"
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined'
import InfoProduct from "./sub_components/info_product"
import Tarification from "./sub_components/tarification"
import Stock from "./sub_components/stock"
import Expedition from "./sub_components/expédition"
import Variantes from "./sub_components/variant"
import Apercu from "./sub_components/aperçu"
import ProductOrganisation from "./sub_components/product_organisation"
import ThemeModel from "./sub_components/modèle_de_thème"
import { useShop } from "@contexts/page_contexts/shop_context"
import { useQuery, useMutation } from "@apollo/client"
import { GET_PRODUCTS, UPDATE_PRODUCT } from "../../../../api/apollo/endpoints/products"
import { uploadToCloudinary } from "../../../../utils/upload/cloudinary"
import { useParams } from "react-router-dom"

export default function UpdateProductPage() {
  const theme = useTheme()
  const { id } = useParams<{ id: string }>();
  const { data: productsData, loading: loadingProducts } = useQuery(GET_PRODUCTS);

  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [form, setForm] = useState({
    _id: "",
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
  })
  const { setProducts } = useShop()
  const [updateProduct, { error }] = useMutation(UPDATE_PRODUCT)

  useEffect(() => {
    if (id && productsData?.products) {
      const prod = productsData.products.find((p: any) => p._id === id);
      if (prod) setForm((prev) => ({ ...prev, ...prod, _id: prod._id }));
    }
    // eslint-disable-next-line
  }, [id, productsData])

  const handleChange = (field: string, value: any) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      // Upload images to Cloudinary if needed
      const uploadedImages = await Promise.all(
        form.images.map(async (img) => {
          if (typeof img === "string") return img
          return await uploadToCloudinary(img)
        })
      )
      // Ici on suppose que l'ID du produit à updater est dans form._id
      await updateProduct({ variables: { id: form._id, ...form, images: uploadedImages } })
      setSaved(true)
    } catch (e) {
      // Gère l'erreur si besoin
    }
    setSaving(false)
  }

  const handleCancel = () => {
    // TODO: logique d'annulation (ex: navigation ou reset)
  }
  const collectionsList = ["Home page", "Soldes", "Nouveautés"]

  return (
    <Box sx={{ p: { xs: 2, sm: 6 }, maxWidth: 900, mx: 'auto' }}>
      <Box sx={{ bgcolor: theme.palette.background.paper, color: theme.palette.text.primary, p: 1, borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3, border: '1px solid', borderColor: theme.palette.divider }}>
        <Box display="flex" alignItems="center" gap={1}>
          <InfoOutlinedIcon fontSize="small" />
          <Typography fontSize={15}>{saved ? "Produit enregistré" : "Produit non enregistré"}</Typography>
        </Box>
        <Box display="flex" gap={1}>
          <Button variant="text" sx={{ color: theme.palette.text.secondary, fontWeight: 500 }} onClick={handleCancel}>Annuler</Button>
          <Button variant="contained" color="primary" disabled={saving} sx={{ fontWeight: 500 }} onClick={handleSave}>Enregistrer</Button>
        </Box>
      </Box>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" fontWeight={700} mb={3} color="text.primary">
          Modifier un produit
        </Typography>
        {loadingProducts ? (
          <Typography>Chargement...</Typography>
        ) : (
          <>
            <InfoProduct
              title={form.title}
              description={form.description}
              category={form.category}
              images={form.images}
              onChange={handleChange}
            />
            <Tarification
              price={form.price}
              comparePrice={form.comparePrice}
              taxed={form.taxed}
              cost={form.cost}
              onChange={handleChange}
            />
            <Stock
              value={form.stock}
              onChange={v => handleChange("stock", v)}
            />
            <Expedition
              value={form.expedition}
              onChange={v => handleChange("expedition", v)}
            />
            <Variantes
              value={form.variants}
              onChange={v => handleChange("variants", v)}
            />
            <Apercu
              value={form.apercu}
              onChange={v => handleChange("apercu", v)}
            />
            <ProductOrganisation
              value={form.productOrganisation}
              collectionsList={collectionsList}
              onChange={v => handleChange("productOrganisation", v)}
            />
            <ThemeModel value={form.theme} onChange={v => handleChange("theme", v)} />
            <Box display="flex" justifyContent="flex-end" mt={4}>
              <Button variant="contained" color="primary" disabled={saving} sx={{ fontWeight: 500, minWidth: 140 }} onClick={handleSave}>
                Enregistrer
              </Button>
            </Box>
            {error && <Typography color="error" mt={2}>{error.message}</Typography>}
            {saved && <Typography color="success.main" mt={2}>Produit enregistré avec succès !</Typography>}
          </>
        )}
      </Paper>
    </Box>
  )
}