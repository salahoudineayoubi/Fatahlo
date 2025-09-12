import React, { useState } from "react"
import { Box, Tabs, Tab, useMediaQuery, useTheme } from "@mui/material"
import DescriptionTab from "./sub_components/description"
import ShippingTab from "./sub_components/shipping"
import RecentlyViewedTab from "./sub_components/recently_viewed"
import ReviewsTab from "./sub_components/reviews"
import CustomerReviewsTab from "./sub_components/customer_reviews"

type RatingTabsProps = {
  onAddToCart: (product: any, color: string) => void
}

const RatingTabs: React.FC<RatingTabsProps> = ({ onAddToCart }) => {
  const [tab, setTab] = useState(0)
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"))

  const tabList = [
    { label: "Description", component: <DescriptionTab /> },
    { label: "Shipping & Returns", component: <ShippingTab /> },
    { label: "Recently Viewed", component: <RecentlyViewedTab onAddToCart={onAddToCart} /> },
    { label: "Reviews", component: <ReviewsTab /> },
    { label: "Customer Reviews", component: <CustomerReviewsTab /> },
  ]

  return (
    <Box sx={{ width: "100%" }}>
      <Tabs
        value={tab}
        onChange={(_, v) => setTab(v)}
        variant={isMobile ? "scrollable" : "fullWidth"}
        scrollButtons={isMobile ? "auto" : false}
        centered={!isMobile}
        sx={{
          mb: 2,
          borderBottom: 1,
          borderColor: "divider",
        }}
      >
        {tabList.map((t, i) => (
          <Tab key={t.label} label={t.label} sx={{ fontSize: isMobile ? 13 : 16 }} />
        ))}
      </Tabs>
      <Box sx={{ p: { xs: 1, sm: 2, md: 3 } }}>
        {tabList[tab].component}
      </Box>
    </Box>
  )
}

export default RatingTabs