import React from "react"
import { Box, Typography, Button, Divider, IconButton, useMediaQuery, useTheme } from "@mui/material"
import { Link } from "react-router-dom"
import RemoveIcon from "@mui/icons-material/Delete"
import EditIcon from "@mui/icons-material/Edit"
import { products } from "@utils/fake"

const cartItems = [
  { ...products[0], quantity: 1 }, // Red Shoes
  { ...products[1], quantity: 2 }, // Blue Shirt
  { ...products[2], quantity: 5 }, // Green Shoes
]

const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)

const MyCart: React.FC = () => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down("md"))
  return (
    <Box sx={{ maxWidth: 1200, mx: "auto", mt: 2, px: 2 }}>
      <Typography variant="h3" align="center" sx={{ mb: 1, fontFamily: "Cormorant Garamond, serif" }}>
        MY CART
      </Typography>
      <Typography align="center" sx={{ mb: 4, fontSize: 18 }}>
        ( {cartItems.reduce((sum, item) => sum + item.quantity, 0)} Items | ${subtotal.toFixed(2)} Subtotal )
      </Typography>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          gap: 4,
          flexWrap: "nowrap",
          alignItems: "flex-start",
        }}
      >
        {/* Cart Table */}
        <Box sx={{ flex: 2, minWidth: 0 }}>
          <Box sx={{ display: "grid", gridTemplateColumns: "1.2fr 2.5fr 1fr", alignItems: "center", mb: 2 }}>
            <Typography fontWeight={600}>Items</Typography>
            <Typography fontWeight={600}>Details</Typography>
            <Typography fontWeight={600}>Total</Typography>
          </Box>
          <Divider sx={{ mb: 2 }} />
          {cartItems.map((item) => (
            <React.Fragment key={item.id}>
              <Box sx={{ display: "grid", gridTemplateColumns: "1.2fr 2.5fr 1fr", alignItems: "center", mb: 2 }}>
                {/* Image */}
                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <img
                    src={Array.isArray(item.images) ? item.images[0] : item.images}
                    alt={item.name}
                    style={{ width: 100, height: 100, objectFit: "cover", borderRadius: 8 }}
                  />
                </Box>
                {/* Details */}
                <Box>
                  <Typography fontWeight={600}>{item.name}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Color: {item.color}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Size: {item.size}
                  </Typography>
                  <Typography fontWeight={500} sx={{ mt: 1 }}>${item.price.toFixed(2)}</Typography>
                  {/* Exemple promo */}
                  {item.bestSeller && (
                    <Typography color="error" fontWeight={600} fontSize={14} sx={{ mt: 1 }}>
                     PemiMarket Exclusive Promo! <br />
                      <span style={{ color: "#222", fontWeight: 700, fontSize: 13 }}>BESTSELLER</span>
                    </Typography>
                  )}
                </Box>
                {/* Quantity & Actions & Total */}
                <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 1 }}>
                  <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                    <Button size="small" variant="outlined" sx={{ minWidth: 32, px: 0 }}>-</Button>
                    <Typography sx={{ mx: 2 }}>{item.quantity}</Typography>
                    <Button size="small" variant="outlined" sx={{ minWidth: 32, px: 0 }}>+</Button>
                  </Box>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <IconButton size="small"><EditIcon fontSize="small" /></IconButton>
                    <IconButton size="small"><RemoveIcon fontSize="small" /></IconButton>
                  </Box>
                  <Typography fontWeight={600} sx={{ mt: 1 }}>
                    ${(item.price * item.quantity).toFixed(2)}
                  </Typography>
                </Box>
              </Box>
              <Divider sx={{ mb: 2 }} />
            </React.Fragment>
          ))}
        </Box>
        {/* Order Summary */}
        <Box
          sx={{
            flex: 1,
            minWidth: 280,
            maxWidth: 340,
            bgcolor: "#fff",
            borderRadius: 3,
            boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
            p: 3,
            height: "fit-content",
            mt: { xs: 4, md: 0 },
            alignSelf: { xs: "center", md: "flex-start" },
            width: { xs: "100%", sm: 400, md: "auto" },
          }}
        >
          <Typography variant="h6" sx={{ mb: 2, fontFamily: "Cormorant Garamond, serif" }}>
            Order Summary
          </Typography>
          <Divider sx={{ mb: 2 }} />
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
            <Typography fontWeight={600}>Subtotal</Typography>
            <Typography fontWeight={600}>${subtotal.toFixed(2)}</Typography>
          </Box>
          {/* Paiement Klarna ou autre */}
          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" color="text.secondary">
              From <b>${(subtotal / 12).toFixed(2)}/month</b> with Klarna <a href="#">Learn more</a>
            </Typography>
          </Box>
          <Button
            component={Link}
            to="/checkout"
            variant="contained"
            color="primary"
            fullWidth
            sx={{
              borderRadius: 4,
              fontWeight: 600,
              fontSize: 18,
              py: 1.5,
              bgcolor: "#222",
              "&:hover": { bgcolor: "#333" }
            }}
          >
            Checkout
          </Button>
        </Box>
      </Box>
    </Box>
  )
}

export default MyCart