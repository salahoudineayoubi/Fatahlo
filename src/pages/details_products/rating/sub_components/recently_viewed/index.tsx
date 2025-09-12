import React, { useState } from "react"
import { Box, Typography, Button, MenuItem, Select } from "@mui/material"

type RecentlyViewedProduct = {
  id: string
  name: string
  image: string
  price: number
  colors: string[]
}

const recentlyViewedMock: RecentlyViewedProduct[] = [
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
  {
    id: "4",
    name: "Brookstone Keane 29\" Hardside Spinner Suitcase",
    image: "/images/products/suitcase.jpg",
    price: 320,
    colors: ["Black / 29 Inch"],
  },
]

const RecentlyViewedTab: React.FC<{
  onAddToCart: (product: RecentlyViewedProduct, color: string) => void
}> = ({ onAddToCart }) => {
  const [selectedColors, setSelectedColors] = useState<{ [id: string]: string }>(
    () => Object.fromEntries(recentlyViewedMock.map(p => [p.id, p.colors[0]]))
  )

  const handleColorChange = (id: string, color: string) => {
    setSelectedColors(prev => ({ ...prev, [id]: color }))
  }

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h5" align="center" sx={{ letterSpacing: 2, mb: 3 }}>
        RECENTLY VIEWED
      </Typography>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" }, // vertical on mobile, horizontal on desktop
          justifyContent: { xs: "center", sm: "center" },
          alignItems: { xs: "center", sm: "flex-start" },
          gap: 2,
        }}
      >
        {recentlyViewedMock.map((prod) => (
          <Box
            key={prod.id}
            sx={{
              width: 240,
              mx: { xs: 0, sm: 2 },
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              mb: 2,
            }}
          >
            <img
              src={prod.image}
              alt={prod.name}
              style={{ width: "100%", height: 160, objectFit: "cover", borderRadius: 8 }}
            />
            <Typography sx={{ mt: 1, fontWeight: 500, textAlign: "center" }}>{prod.name}</Typography>
            <Typography sx={{ color: "text.secondary", fontSize: 14, mb: 1 }}>
              ${prod.price.toLocaleString()}
            </Typography>
            <Select
              size="small"
              value={selectedColors[prod.id]}
              onChange={(e) => handleColorChange(prod.id, e.target.value)}
              sx={{ mb: 1, width: "100%" }}
            >
              {prod.colors.map((color) => (
                <MenuItem key={color} value={color}>{color}</MenuItem>
              ))}
            </Select>
            <Button
              variant="contained"
              fullWidth
              onClick={() => onAddToCart(prod, selectedColors[prod.id])}
            >
              Add To Cart
            </Button>
          </Box>
        ))}
      </Box>
    </Box>
  )
}

export default RecentlyViewedTab