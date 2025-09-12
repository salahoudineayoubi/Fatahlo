import React, { useState } from "react"
import {
  Box,
  Typography,
  TextField,
  Button,
  Divider,
  GridLegacy as Grid
} from "@mui/material"
import { products } from "@utils/fake"

// Ajoute une quantité fictive pour la démo
const summaryProducts = products.slice(0, 2).map((p, i) => ({
  ...p,
  quantity: i === 0 ? 2 : 6,
}))

export default function Summary() {
  const [promo, setPromo] = useState("")

  const subtotal = summaryProducts.reduce((acc, p) => acc + p.price * p.quantity, 0)
  const totalItems = summaryProducts.reduce((acc, p) => acc + p.quantity, 0)
  const shipping = "Enter shipping address"
  const total = subtotal

  return (
    <Box sx={{ width: 1, maxWidth: 400, mx: { xs: "auto", md: 0 }, p: 0 }}>
      {/* Product List */}
      <Grid container direction="column" spacing={2}>
        {summaryProducts.map(product => (
          <Grid item key={product.id}>
            <Grid container alignItems="flex-start" wrap="nowrap">
              <Grid item sx={{ position: "relative", mr: 2 }}>
                <Box
                  component="img"
                  src={product.images[0]}
                  alt={product.name}
                  sx={{ width: 56, height: 56, objectFit: "cover", borderRadius: 1 }}
                />
                <Box
                  sx={{
                    position: "absolute",
                    top: -8,
                    left: -8,
                    bgcolor: "#222",
                    color: "#fff",
                    width: 24,
                    height: 24,
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 14,
                    fontWeight: 600,
                    zIndex: 1,
                  }}
                >
                  {product.quantity}
                </Box>
              </Grid>
              <Grid item xs zeroMinWidth>
                <Typography variant="body1" fontWeight={500} sx={{ mb: 0.5, fontSize: 16, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {product.name}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ fontSize: 13 }}>
                  {product.color} / {product.size}
                </Typography>
              </Grid>
              <Grid item sx={{ minWidth: 70, textAlign: "right" }}>
                <Typography variant="body2" fontWeight={400} sx={{ fontSize: 15 }}>
                  ${(product.price * product.quantity).toFixed(2)}
                </Typography>
              </Grid>
            </Grid>
          </Grid>
        ))}
      </Grid>

      {/* Promo code */}
      <Grid container alignItems="center" spacing={1} sx={{ my: 2 }}>
        <Grid item xs>
          <TextField
            fullWidth
            size="small"
            placeholder="Discount code or gift card"
            value={promo}
            onChange={e => setPromo(e.target.value)}
            sx={{ borderRadius: 1 }}
          />
        </Grid>
        <Grid item>
          <Button variant="outlined" sx={{ minWidth: 70, height: 40 }}>
            Apply
          </Button>
        </Grid>
      </Grid>

      {/* Subtotal, Shipping */}
      <Grid container justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
        <Grid item>
          <Typography variant="body2">Subtotal · {totalItems} items</Typography>
        </Grid>
        <Grid item>
          <Typography variant="body2">${subtotal.toFixed(2)}</Typography>
        </Grid>
      </Grid>
      <Grid container justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
        <Grid item>
          <Typography variant="body2">Shipping</Typography>
        </Grid>
        <Grid item>
          <Typography variant="body2" color="text.secondary">{shipping}</Typography>
        </Grid>
      </Grid>
      <Divider sx={{ my: 2 }} />

      {/* Total */}
      <Grid
        container
        justifyContent="space-between"
        alignItems="center"
        wrap="nowrap"
        sx={{ mb: 2, minWidth: 0 }}
      >
        <Grid item>
          <Typography variant="h6" sx={{ fontWeight: 500 }}>Total</Typography>
        </Grid>
        <Grid item sx={{ display: "flex", alignItems: "center", minWidth: 0 }}>
          <Typography variant="caption" color="text.secondary" sx={{ mr: 1, whiteSpace: "nowrap" }}>
            USD
          </Typography>
          <Typography
            variant="h5"
            component="span"
            sx={{
              fontWeight: 600,
              whiteSpace: "nowrap",
              minWidth: 0,
              overflow: "hidden",
              textOverflow: "ellipsis"
            }}
          >
            ${total.toFixed(2)}
          </Typography>
        </Grid>
      </Grid>
    </Box>
  )
}