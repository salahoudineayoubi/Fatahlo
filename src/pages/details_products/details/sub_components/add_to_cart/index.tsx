import React from "react"
import { Box, Typography, Button, Select, MenuItem, InputLabel, FormControl, IconButton, Divider, Checkbox, FormControlLabel } from "@mui/material"
import AddIcon from "@mui/icons-material/Add"
import RemoveIcon from "@mui/icons-material/Remove"

interface Review {
  rating: number
  count: number
}

interface BundleOption {
  id: number
  label: string
  price: string
  image: string
}

interface AddToCartSectionProps {
  bestseller?: boolean
  title: string
  brand: string
  price: string
  review: Review
  promo?: string
  promoLabel?: string
  colorLabel: string
  color: string
  colorOptions: string[]
  quantity: number
  onQuantityChange: (qty: number) => void
  onColorChange?: (color: string) => void // <-- Ajoute cette prop
  onAddToCart: () => void
  paymentInfo?: string
  paymentDetails?: string
  bundleOptions?: BundleOption[]
  selectedBundleIds?: number[]
  onBundleChange?: (ids: number[]) => void
}

const AddToCartSection: React.FC<AddToCartSectionProps> = ({
  bestseller,
  title,
  brand,
  price,
  review,
  promo,
  promoLabel,
  colorLabel,
  color,
  colorOptions,
  quantity,
  onQuantityChange,
  onColorChange, // <-- Ajoute ici
  onAddToCart,
  paymentInfo,
  paymentDetails,
  bundleOptions = [],
  selectedBundleIds = [],
  onBundleChange,
}) => {
  const handleBundleToggle = (id: number) => {
    if (!onBundleChange) return
    if (selectedBundleIds.includes(id)) {
      onBundleChange(selectedBundleIds.filter((b) => b !== id))
    } else {
      onBundleChange([...selectedBundleIds, id])
    }
  }

  return (
    <Box sx={{ maxWidth: 420, width: "100%", ml: { md: 4 }, mt: { xs: 3, md: 0 } }}>
      {bestseller && (
        <Typography variant="caption" sx={{ fontWeight: 700, color: "text.secondary", mb: 1 }}>
          BESTSELLER
        </Typography>
      )}
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
        {title}
      </Typography>
      <Typography variant="body2" sx={{ mb: 1 }}>
        By {brand}
      </Typography>
      <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
        <Typography sx={{ color: "primary.main", fontWeight: 700, fontSize: 24, mr: 2 }}>{price}</Typography>
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <Typography sx={{ color: "#FFC107", fontWeight: 700, mr: 0.5 }}>★</Typography>
          <Typography sx={{ fontWeight: 600 }}>{review.rating}</Typography>
          <Typography sx={{ ml: 1, color: "text.secondary" }}>{review.count} Reviews</Typography>
        </Box>
        {promo && (
          <Typography sx={{ ml: 2, color: "secondary.main", fontWeight: 700, fontSize: 12 }}>
            {promoLabel || "EXCLUSIVE PROMO!"}
          </Typography>
        )}
      </Box>
      {promo && (
        <Box sx={{ mb: 1 }}>
          <Typography variant="body2" sx={{ color: "success.main" }}>
            {promo}
          </Typography>
        </Box>
      )}
      {paymentInfo && (
        <Typography variant="body2" sx={{ mb: 1 }}>
          {paymentInfo}
        </Typography>
      )}
      {paymentDetails && (
        <Typography variant="caption" sx={{ mb: 2, display: "block" }}>
          {paymentDetails}
        </Typography>
      )}
      <Box sx={{ my: 2 }}>
        <FormControl fullWidth>
          <InputLabel>{colorLabel}</InputLabel>
          <Select
            value={color}
            label={colorLabel}
            onChange={e => onColorChange && onColorChange(e.target.value)} // <-- Ajoute ceci
          >
            {colorOptions.map((opt) => (
              <MenuItem key={opt} value={opt}>{opt}</MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>
      <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
        <IconButton onClick={() => onQuantityChange(Math.max(1, quantity - 1))}><RemoveIcon /></IconButton>
        <Box sx={{ px: 2, fontWeight: 600 }}>{quantity}</Box>
        <IconButton onClick={() => onQuantityChange(quantity + 1)}><AddIcon /></IconButton>
      </Box>
      <Button
        fullWidth
        variant="contained"
        color="primary"
        size="large"
        sx={{ borderRadius: 8, fontWeight: 700, py: 1.5, mb: 2 }}
        onClick={onAddToCart}
      >
        Add To Cart
      </Button>
      {bundleOptions.length > 0 && (
        <>
          <Divider sx={{ my: 3 }} />
          <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
            COMPLETE YOUR PURCHASE
          </Typography>
          {bundleOptions.map((bundle) => (
            <Box key={bundle.id} sx={{ display: "flex", alignItems: "center", mb: 2 }}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={selectedBundleIds.includes(bundle.id)}
                    onChange={() => handleBundleToggle(bundle.id)}
                  />
                }
                label={
                  <Box sx={{ display: "flex", alignItems: "center" }}>
                    <Box
                      component="img"
                      src={bundle.image}
                      alt={bundle.label}
                      sx={{ width: 56, height: 56, objectFit: "cover", mr: 2, borderRadius: 2 }}
                    />
                    <Box>
                      <Typography variant="body2">{bundle.label}</Typography>
                      <Typography variant="caption" sx={{ color: "text.secondary" }}>{bundle.price}</Typography>
                    </Box>
                  </Box>
                }
              />
            </Box>
          ))}
        </>
      )}
    </Box>
  )
}

export default AddToCartSection