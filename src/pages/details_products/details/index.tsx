import React, { useState } from "react"
import { Box, Typography, Divider, Paper } from "@mui/material"
import { useParams } from "react-router-dom"
import { useQuery } from "@apollo/client"
import { GET_CJ_PRODUCT_DETAIL, GET_CJ_PRODUCT_VARIANTS } from "../../../api/apollo/endpoints/cj/products"
import LoadingScreen from "@components/loading_screen"
import ProductGallery from "./sub_components/product_gallery"
import ProductMainInfo from "./sub_components/product_main_infos"
import ProductVariants from "./sub_components/product_variants"
import AddToCartSection from "./sub_components/add_to_cart"
import ImageModal from "./sub_components/ image_modal"
import CartDrawer, { CartItem, InterestedProduct } from "./sub_components/cart_drawer"
import RatingTabs from "../rating"
const styles = {
  root: {
    p: { xs: 1, md: 4 },
    maxWidth: 1400,
    mx: "auto",
  },
  main: {
    display: "flex",
    flexDirection: { xs: "column", md: "row" },
    gap: 6,
    alignItems: "flex-start",
  },
  galleryBox: {
    flex: "0 0 420px",
    minWidth: 320,
    maxWidth: 420,

    p: 2,

  },
  infoBox: {
    flex: 1,

    p: 3,

  },
  sectionTitle: {
    fontWeight: 700,
    fontSize: 22,
    mb: 2,
    color: "#222",
    letterSpacing: 0.2,
  },
  divider: { my: 2, borderColor: "#eee" },
  characteristics: {
    display: "flex",
    flexWrap: "wrap",
    gap: 4,
    mt: 1,
  },
  characteristicBox: {
    minWidth: 120,
    mb: 1,
  },
  label: {
    fontWeight: 600,
    color: "#666",
    fontSize: 15,
  },
  value: {
    color: "#222",
    fontSize: 15,
  },
  description: {
    mb: 2,
    color: "#444",
    fontSize: 16,
    lineHeight: 1.7,
  },
}

const ProductPage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const { data, loading, error } = useQuery(GET_CJ_PRODUCT_DETAIL, { variables: { pid: id } })
  const { data: variantsData, loading: variantsLoading, error: variantsError } = useQuery(GET_CJ_PRODUCT_VARIANTS, { variables: { pid: id } })

  const product = data?.cjProductDetail
  const variants = variantsData?.cjProductVariants?.data || []

  const [selectedVariantId, setSelectedVariantId] = useState<string | undefined>(undefined)
  const [quantity, setQuantity] = useState(1)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedImage, setSelectedImage] = useState(0)

  if (loading || variantsLoading) return <LoadingScreen loading={true}>{null}</LoadingScreen>
  if (error || variantsError) return <Typography color="error">{error?.message || variantsError?.message}</Typography>
  if (!product) return <Typography>Aucun produit trouvé.</Typography>

  // Sélection de la variante courante
  const selectedVariant = variants.find((v: any) => v.vid === selectedVariantId) || variants[0]

  // Images à afficher
  const images =
    selectedVariant && selectedVariant.variantImage
      ? [{ url: selectedVariant.variantImage, alt: selectedVariant.variantNameEn || selectedVariant.variantName || "" }]
      : product?.productImage
        ? [{ url: product.productImage, alt: product.productNameEn || product.productName || "" }]
        : []

  // Miniatures des variantes (pour la galerie)
  const variantThumbnails = variants
    .filter((v: any) => v.variantImage)
    .map((v: any) => ({
      url: v.variantImage,
      alt: v.variantNameEn || v.variantName || "",
      vid: v.vid,
    }))

  // Images pour la modal
  const modalThumbnails = [
    ...images,
    ...variantThumbnails.filter(
      (v: { url: string }) => !images.some((img) => img.url === v.url)
    ),
  ]

  // Ajout au panier
  const handleAddToCart = () => {
    setCartItems((prev) => [
      ...prev,
      {
        id: String(product.pid),
        name: product.productNameEn || product.productName,
        image: selectedVariant?.variantImage || product.productImage,
        price: selectedVariant?.variantSellPrice || product.sellPrice,
        quantity,
        color: selectedVariant?.variantNameEn || "",
        availableColors: [],
      },
    ])
    setDrawerOpen(true)
  }

  // Navigation images
  const handlePrevImage = () => setSelectedImage((prev) => (prev - 1 + images.length) % images.length)
  const handleNextImage = () => setSelectedImage((prev) => (prev + 1) % images.length)

  return (
    <Box sx={styles.root}>
      <Box sx={styles.main}>
        {/* Galerie produit */}
        <Box sx={styles.galleryBox}>
          <ProductGallery
            images={images}
            variantThumbnails={variantThumbnails}
            onVariantHover={vid => setSelectedVariantId(vid)}
            selectedImage={selectedImage}
            setSelectedImage={setSelectedImage}
            onMainImageClick={() => setModalOpen(true)}
            onPrevImage={handlePrevImage}
            onNextImage={handleNextImage}
            styles={styles}
          />
        </Box>

        {/* Infos principales et variantes */}
        <Box sx={styles.infoBox}>
          <ProductMainInfo product={product} styles={styles} />
          <Divider sx={styles.divider} />
          <ProductVariants
            variants={variants}
            selectedVariantId={selectedVariantId}
            onSelect={setSelectedVariantId}
            styles={styles}
          />
          <AddToCartSection
            bestseller
            title={product.productNameEn || product.productName}
            brand={product.supplierName || ""}
            price={`${selectedVariant?.variantSellPrice || product.sellPrice} $`}
            review={{ rating: 0, count: 0 }}
            promo=""
            promoLabel=""
            colorLabel="Variante"
            color={selectedVariant?.variantNameEn || ""}
            colorOptions={[]}
            quantity={quantity}
            onQuantityChange={setQuantity}
            onColorChange={() => {}}
            onAddToCart={handleAddToCart}
            paymentInfo=""
            paymentDetails=""
            bundleOptions={[]}
            selectedBundleIds={[]}
            onBundleChange={() => {}}
          />
        </Box>
      </Box>

      {/* Description, caractéristiques, etc. */}
      <Box sx={{ mt: 4 }}>
        <Divider sx={styles.divider} />
        <Typography sx={styles.sectionTitle}>Description</Typography>
        <Typography sx={styles.description}>{product.description}</Typography>
        <Divider sx={styles.divider} />
        <Typography sx={styles.sectionTitle}>Caractéristiques</Typography>
        <Box sx={styles.characteristics}>
          <Box sx={styles.characteristicBox}>
            <Typography sx={styles.label}>Catégorie</Typography>
            <Typography sx={styles.value}>{product.categoryName}</Typography>
          </Box>
          <Box sx={styles.characteristicBox}>
            <Typography sx={styles.label}>Poids</Typography>
            <Typography sx={styles.value}>{product.productWeight} {product.productUnit}</Typography>
          </Box>
          <Box sx={styles.characteristicBox}>
            <Typography sx={styles.label}>Matériau</Typography>
            <Typography sx={styles.value}>{product.materialNameEn || product.materialName}</Typography>
          </Box>
          <Box sx={styles.characteristicBox}>
            <Typography sx={styles.label}>Packaging</Typography>
            <Typography sx={styles.value}>{product.packingNameEn || product.packingName}</Typography>
          </Box>
          <Box sx={styles.characteristicBox}>
            <Typography sx={styles.label}>Code douane</Typography>
            <Typography sx={styles.value}>{product.entryCode}</Typography>
          </Box>
        </Box>
      </Box>

      {/* Avis / tabs */}
      <Box sx={{ mt: 6 }}>
        <RatingTabs onAddToCart={() => {}} />
      </Box>

      {/* Panier & modal images */}
      <CartDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        cartItems={cartItems}
        onQuantityChange={() => {}}
        onRemove={() => {}}
        onColorChange={() => {}}
        interestedProducts={[]}
        onAddInterestedProduct={() => {}}
      />
      <ImageModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        images={modalThumbnails}
        selectedIndex={selectedImage}
        setSelectedIndex={setSelectedImage}
        styles={{ modalBox: { display: "flex", alignItems: "center", justifyContent: "center", height: "100vh" } }}
      />
    </Box>
  )
}

export default ProductPage