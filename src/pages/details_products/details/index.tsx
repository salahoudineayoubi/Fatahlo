import React, { useState } from "react"
import { Box, IconButton, Modal, useMediaQuery, useTheme } from "@mui/material"
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew"
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos"
import CloseIcon from "@mui/icons-material/Close"
import AddToCartSection from "./sub_components/add_to_cart"
import ProductThumbnails from "./sub_components/ product_thumbnails"
import { product } from "@utils/fake"
import CartDrawer, { CartItem, InterestedProduct } from "./sub_components/cart_drawer"
import ProductViewedToast from "./sub_components/product_vewed_toast"
import RatingTabs from "../rating"
const bundleOptions = [
  {
    id: 1,
    label: "Osaki Massage Chair Cleaner & Chair Cover Bundle",
    price: "$69.99",
    image: "/images/bundle/bundle1.png",
  },
]

const interestedProductsMock: InterestedProduct[] = [
  {
    id: "2",
    name: "Osaki OP-4D Master Massage Chair",
    image: "/images/products/chair1.jpg",
    price: 13999,
    colors: ["Black", "Brown"],
  },
  {
    id: "3",
    name: "Osaki Sonno XT-1 GravZero Massage Recliner",
    image: "/images/products/chair2.jpg",
    price: 1699,
    colors: ["Black"],
  },
]

const ImageModal = ({
  open,
  onClose,
  images,
  selectedIndex,
  setSelectedIndex,
}: {
  open: boolean
  onClose: () => void
  images: { url: string; alt: string }[]
  selectedIndex: number
  setSelectedIndex: (index: number) => void
}) => {
  const handlePrev = () => {
    setSelectedIndex((selectedIndex - 1 + images.length) % images.length)
  }
  const handleNext = () => {
    setSelectedIndex((selectedIndex + 1) % images.length)
  }

  return (
    <Modal open={open} onClose={onClose}>
      <Box
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "90vw",
          height: "100vh",
          bgcolor: "rgba(0,0,0,0.9)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          // zIndex: 2000,
        }}
      >
        {/* Close button */}
        <IconButton
          onClick={onClose}
          sx={{
            position: "absolute",
            top: 24,
            right: 24,
            color: "#fff",
            bgcolor: "rgba(0,0,0,0.5)",
            "&:hover": { bgcolor: "rgba(0,0,0,0.7)" },
            zIndex: 2100,
          }}
          aria-label="Close"
        >
          <CloseIcon fontSize="large" />
        </IconButton>
        {/* Previous */}
        <IconButton
          onClick={handlePrev}
          sx={{
            position: "absolute",
            left: 24,
            color: "#fff",
            bgcolor: "rgba(0,0,0,0.5)",
            "&:hover": { bgcolor: "rgba(0,0,0,0.7)" },
          }}
        >
          <ArrowBackIosNewIcon fontSize="large" />
        </IconButton>
        {/* Image */}
        <img
          src={images[selectedIndex].url}
          alt={images[selectedIndex].alt}
          style={{
            maxWidth: "90vw",
            maxHeight: "90vh",
            display: "block",
          }}
        />
        {/* Next */}
        <IconButton
          onClick={handleNext}
          sx={{
            position: "absolute",
            right: 24,
            color: "#fff",
            bgcolor: "rgba(0,0,0,0.5)",
            "&:hover": { bgcolor: "rgba(0,0,0,0.7)" },
          }}
        >
          <ArrowForwardIosIcon fontSize="large" />
        </IconButton>
      </Box>
    </Modal>
  )
}
const ProductPage: React.FC = () => {
  const [quantity, setQuantity] = useState(1)
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || "")
  const [selectedBundles, setSelectedBundles] = useState<number[]>([])
  const [selectedImage, setSelectedImage] = useState(0)
  const [modalOpen, setModalOpen] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [interestedProducts, setInterestedProducts] = useState<InterestedProduct[]>(interestedProductsMock)
  const [toastOpen, setToastOpen] = useState(false)
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down("md"))

  // Ajoute le produit principal au panier
  const handleAddToCart = () => {
    setCartItems((prev) => {
      const idx = prev.findIndex(
        (item) => String(item.id) === String(product.id) && item.color === selectedColor
      )
      if (idx !== -1) {
        setToastOpen(true)
        const updated = [...prev]
        updated[idx].quantity += quantity
        return updated
      }
      return [
        ...prev,
        {
          id: String(product.id),
          name: product.name,
          image: product.images[0].url,
          price: product.price,
          quantity,
          color: selectedColor,
          availableColors: product.colors.map((c) => c.name),
        },
      ]
    })
    setDrawerOpen(true)
  }

  // Ajoute un produit "Recently Viewed" ou "Still Interested?" au panier
  const handleAddToCartFromTab = (prod: InterestedProduct, color: string) => {
    setCartItems((prev) => {
      const idx = prev.findIndex(
        (item) => String(item.id) === String(prod.id) && item.color === color
      )
      if (idx !== -1) {
        setToastOpen(true)
        const updated = [...prev]
        updated[idx].quantity += 1
        return updated
      }
      return [
        ...prev,
        {
          id: String(prod.id),
          name: prod.name,
          image: prod.image,
          price: prod.price,
          quantity: 1,
          color,
          availableColors: prod.colors,
        },
      ]
    })
    setDrawerOpen(true)
  }

  // Change la quantité d'un produit dans le panier
  const handleQuantityChange = (id: string, color: string | undefined, qty: number) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id && item.color === color
          ? { ...item, quantity: Math.max(1, qty) }
          : item
      )
    )
  }

  // Supprime un produit du panier
  const handleRemove = (id: string, color: string | undefined) => {
    setCartItems((prev) => prev.filter((item) => !(item.id === id && item.color === color)))
  }

  // Change la couleur d'un produit dans le panier
  const handleColorChange = (id: string, oldColor: string | undefined, newColor: string) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id && item.color === oldColor
          ? { ...item, color: newColor }
          : item
      )
    )
  }

  // Slide handlers pour mobile
  const handlePrevImage = () => {
    setSelectedImage((prev) => (prev - 1 + product.images.length) % product.images.length)
  }
  const handleNextImage = () => {
    setSelectedImage((prev) => (prev + 1) % product.images.length)
  }

  return (
    <Box sx={{ minHeight: "100vh", width: "100vw", display: "flex", flexDirection: "column", bgcolor: "#fafbfc" }}>
      <Box
        sx={{
          flex: 1,
          width: "100%",
          maxWidth: 1400,
          mx: "auto",
          pt: { xs: 2, md: 6 },
          pb: 0,
          px: { xs: 1, sm: 2, md: 4 },
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: 4,
            alignItems: "flex-start",
            width: "100%",
          }}
        >
          {/* Colonne gauche : images */}
          <Box sx={{ flex: 1, display: "flex", gap: 2, p: 0, width: "100%" }}>
            {/* Miniatures */}
            <Box sx={{ display: { xs: "none", md: "block" }, mr: 2 }}>
              <ProductThumbnails
                images={product.images}
                selectedIndex={selectedImage}
                onSelect={setSelectedImage}
              />
            </Box>
            {/* Image principale (clic => modal) */}
            <Box
              sx={{
                flex: 1,
                minWidth: 0,
                maxWidth: { xs: "100vw", md: 450 },
                position: "relative",
                p: 0,
              }}
            >
              <Box sx={{ cursor: "pointer", p: 0 }} onClick={() => setModalOpen(true)}>
                <img
                  src={product.images[selectedImage].url}
                  alt={product.images[selectedImage].alt}
                  style={{
                    width: "100%",
                    maxWidth: 460,
                    height: "auto",
                    borderRadius: 0,
                    boxShadow: "none",
                    display: "block",
                    margin: 0,
                  }}
                />
              </Box>
              {/* Slide boutons sous l'image sur mobile */}
              <Box
                sx={{
                  display: { xs: "flex", md: "none" },
                  justifyContent: "space-between",
                  alignItems: "center",
                  width: "100vw",
                  position: "absolute",
                  bottom: 8,
                  left: 0,
                  px: 2,
                  zIndex: 10,
                }}
              >
                <IconButton
                  onClick={(e) => {
                    e.stopPropagation()
                    handlePrevImage()
                  }}
                  sx={{
                    width: 40,
                    height: 4,
                    bgcolor: "grey.400",
                    borderRadius: 2,
                    minWidth: 40,
                    minHeight: 4,
                    p: 0,
                    "&:hover": { bgcolor: "grey.600" },
                  }}
                  aria-label="Previous image"
                />
                <IconButton
                  onClick={(e) => {
                    e.stopPropagation()
                    handleNextImage()
                  }}
                  sx={{
                    width: 40,
                    height: 4,
                    bgcolor: "grey.400",
                    borderRadius: 2,
                    minWidth: 40,
                    minHeight: 4,
                    p: 0,
                    "&:hover": { bgcolor: "grey.600" },
                  }}
                  aria-label="Next image"
                />
              </Box>
            </Box>
          </Box>
          {/* Colonne droite : Add to cart */}
          <Box sx={{ maxWidth: 500, p: 3, width: "100%" }}>
            <AddToCartSection
              bestseller
              title={product.name}
              brand="Osaki"
              price={`$${product.price}`}
              review={{ rating: product.rating, count: product.reviewCount }}
              promo="Get up to $10 off this order with Checkmate."
              promoLabel="BROOKSTONE EXCLUSIVE PROMO!"
              colorLabel="Color"
              color={selectedColor}
              colorOptions={product.colors.map((c) => c.name)}
              quantity={quantity}
              onQuantityChange={setQuantity}
              onAddToCart={handleAddToCart}
              paymentInfo={`From $${(product.price / 24).toFixed(2)}/month, or 4 payments at 0% interest with Klarna`}
              paymentDetails="Learn more"
              bundleOptions={bundleOptions}
              selectedBundleIds={selectedBundles}
              onBundleChange={setSelectedBundles}
            />
          </Box>
        </Box>
        {/* Tabs Description/Shipping/RecentlyViewed/Reviews */}
        <Box sx={{ mt: 6, p: 3 }}>
          <RatingTabs onAddToCart={handleAddToCartFromTab} />
        </Box>
      </Box>
      {/* Drawer Panier */}
      <CartDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        cartItems={cartItems}
        onQuantityChange={handleQuantityChange}
        onRemove={handleRemove}
        onColorChange={handleColorChange}
        interestedProducts={interestedProducts}
        onAddInterestedProduct={handleAddToCartFromTab}
      />
      {/* Toast "déjà consulté ce produit" */}
      <ProductViewedToast
        productName={product.name}
        open={toastOpen}
        onClose={() => setToastOpen(false)}
      />
      {/* Modal plein écran avec navigation */}
      <ImageModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        images={product.images}
        selectedIndex={selectedImage}
        setSelectedIndex={setSelectedImage}
      />
    </Box>
  )
}

export default ProductPage