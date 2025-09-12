import React from "react"
import {
  Drawer, Box, Typography, IconButton, Divider, Button, MenuItem, Select, SelectChangeEvent
} from "@mui/material"
import CloseIcon from "@mui/icons-material/Close"
import DeleteIcon from "@mui/icons-material/Delete"
import { useNavigate } from "react-router-dom" // Ajout

export type CartItem = {
  id: string
  name: string
  image: string
  price: number
  quantity: number
  color?: string
  availableColors?: string[]
}

export type InterestedProduct = {
  id: string
  name: string
  image: string
  price: number
  colors: string[]
}

type CartDrawerProps = {
  open: boolean
  onClose: () => void
  cartItems: CartItem[]
  onQuantityChange: (id: string, color: string | undefined, qty: number) => void
  onRemove: (id: string, color: string | undefined) => void
  onColorChange: (id: string, oldColor: string | undefined, newColor: string) => void
  interestedProducts: InterestedProduct[]
  onAddInterestedProduct: (product: InterestedProduct, color: string) => void
}

const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  onClose,
  cartItems,
  onQuantityChange,
  onRemove,
  onColorChange,
  interestedProducts,
  onAddInterestedProduct,
}) => {
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const [selectedInterestedColors, setSelectedInterestedColors] = React.useState<{ [id: string]: string }>({})
  const navigate = useNavigate() // Ajout

  // Pour gérer le select couleur dans la section "Still Interested?"
  const handleInterestedColorChange = (id: string, color: string) => {
    setSelectedInterestedColors((prev) => ({ ...prev, [id]: color }))
  }

  return (
    <Drawer
      anchor="left"
      open={open}
      onClose={onClose}
      PaperProps={{ sx: { width: { xs: "100vw", sm: 400 }, p: 2 } }}
    >
      <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Mon Panier
        </Typography>
        <IconButton onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </Box>
      <Divider sx={{ mb: 2 }} />

      {/* Panier */}
      {cartItems.length === 0 ? (
        <Typography sx={{ textAlign: "center", mt: 4 }}>Votre panier est vide.</Typography>
      ) : (
        cartItems.map((item) => (
          <Box key={item.id + (item.color || "")} sx={{ display: "flex", mb: 2, alignItems: "center" }}>
            <img
              src={item.image}
              alt={item.name}
              style={{ width: 80, height: 80, objectFit: "cover", borderRadius: 8, marginRight: 16 }}
            />
            <Box sx={{ flex: 1 }}>
              <Typography fontWeight="bold">{item.name}</Typography>
              {/* Sélecteur de couleur */}
              {item.availableColors && item.availableColors.length > 0 && (
                <Select
                  size="small"
                  value={item.color || item.availableColors[0]}
                  onChange={(e: SelectChangeEvent<string>) =>
                    onColorChange(item.id, item.color, e.target.value)
                  }
                  sx={{ mt: 1, mb: 1, minWidth: 100 }}
                >
                  {item.availableColors.map((color) => (
                    <MenuItem key={color} value={color}>{color}</MenuItem>
                  ))}
                </Select>
              )}
              <Box sx={{ display: "flex", alignItems: "center", mt: 1 }}>
                <Button
                  size="small"
                  onClick={() => onQuantityChange(item.id, item.color, item.quantity - 1)}
                >-</Button>
                <Typography sx={{ mx: 1 }}>{item.quantity}</Typography>
                <Button
                  size="small"
                  onClick={() => onQuantityChange(item.id, item.color, item.quantity + 1)}
                >+</Button>
              </Box>
              <Typography fontWeight="bold" color="primary">
                ${item.price}
              </Typography>
            </Box>
            <IconButton onClick={() => onRemove(item.id, item.color)}>
              <DeleteIcon />
            </IconButton>
          </Box>
        ))
      )}

      <Divider sx={{ my: 2 }} />

      {/* Section Still Interested */}
      <Typography variant="h6" sx={{ mb: 2 }}>
        Still Interested?
      </Typography>
      {interestedProducts.length === 0 ? (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Aucun produit consulté récemment.
        </Typography>
      ) : (
        interestedProducts.map((prod) => (
          <Box key={prod.id} sx={{ mb: 3, border: "1px solid #eee", borderRadius: 2, p: 1 }}>
            <img
              src={prod.image}
              alt={prod.name}
              style={{ width: "100%", height: 100, objectFit: "cover", borderRadius: 8, marginBottom: 8 }}
            />
            <Typography fontWeight="bold">{prod.name}</Typography>
            <Typography variant="body2" color="text.secondary">
              ${prod.price}
            </Typography>
            {/* Sélecteur de couleur */}
            {prod.colors.length > 0 && (
              <Select
                size="small"
                value={selectedInterestedColors[prod.id] || prod.colors[0]}
                onChange={(e: SelectChangeEvent<string>) =>
                  handleInterestedColorChange(prod.id, e.target.value)
                }
                sx={{ mt: 1, mb: 1, minWidth: 100 }}
              >
                {prod.colors.map((color) => (
                  <MenuItem key={color} value={color}>{color}</MenuItem>
                ))}
              </Select>
            )}
            <Button
              variant="outlined"
              size="small"
              sx={{ mt: 1 }}
              onClick={() =>
                onAddInterestedProduct(prod, selectedInterestedColors[prod.id] || prod.colors[0])
              }
            >
              + Add to Cart
            </Button>
          </Box>
        ))
      )}

      <Divider sx={{ my: 2 }} />
      <Typography variant="subtitle1" sx={{ mb: 2 }}>
        Total : ${subtotal.toFixed(2)}
      </Typography>
      <Button variant="contained" color="primary" fullWidth sx={{ mb: 1 }}>
        Voir le panier
      </Button>
      <Button
        variant="contained"
        color="secondary"
        fullWidth
        onClick={() => {
          onClose()
          navigate("/checkout")
        }}
      >
        Passer la commande
      </Button>
    </Drawer>
  )
}

export default CartDrawer