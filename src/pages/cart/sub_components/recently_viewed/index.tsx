import React from "react"
import { Box } from "@mui/material"
import RecentlyViewedTab from "@pages/details_products/rating/sub_components/recently_viewed"

const RecentlyViewed: React.FC<{ onAddToCart: (product: any, color: string) => void }> = ({ onAddToCart }) => (
  <Box>
    <RecentlyViewedTab onAddToCart={onAddToCart} />
  </Box>
)

export default RecentlyViewed