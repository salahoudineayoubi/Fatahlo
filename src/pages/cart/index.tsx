import React, { useState } from "react"
import { Box } from "@mui/material"
import MyCart from "./sub_components/my_cart"
import YouMayAlsoLike from "./sub_components/you_may_also_like"
import RecentlyViewed from "./sub_components/recently_viewed"
import CartDrawer from "@pages/details_products/details/sub_components/cart_drawer"
import type { InterestedProduct } from "@pages/details_products/details/sub_components/cart_drawer"

const CartPage: React.FC = () => {
  const [drawerOpen, setDrawerOpen] = useState(false)
  // Ajoute ici la logique pour gérer les items du panier si besoin

  // Handler pour ouvrir le drawer depuis RecentlyViewed
  const handleAddToCart = (product: InterestedProduct, color: string) => {
    setDrawerOpen(true)
  }

  return (
    <Box sx={{ bgcolor: "#f7f7f2", minHeight: "100vh", width: "100vw", display: "flex", flexDirection: "column" }}>
      <Box sx={{ mb: { xs: 6, md: 10 } }}>
        <MyCart />
      </Box>
      <Box sx={{ mb: { xs: 6, md: 10 } }}>
        <YouMayAlsoLike />
      </Box>
      <Box sx={{ mb: { xs: 6, md: 10 } }}>
        <RecentlyViewed onAddToCart={handleAddToCart} />
      </Box>
      <CartDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        cartItems={[]} // à remplacer par tes vrais items
        onQuantityChange={() => {}}
        onRemove={() => {}}
        onColorChange={() => {}}
        interestedProducts={[]} // à remplacer par tes vrais produits
        onAddInterestedProduct={() => {}}
      />
    </Box>
  )
}

export default CartPage