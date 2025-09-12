import React, { useState } from "react"
import { Box, Typography, Tabs, Tab, Button } from "@mui/material"

const ReviewsTab: React.FC = () => {
  const [tab, setTab] = useState(0)

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h5" align="center" sx={{ letterSpacing: 2, mb: 2 }}>
        REVIEWS
      </Typography>
      <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 2 }}>
        <Tab label="Reviews (0)" />
        <Tab label="Questions (0)" />
      </Tabs>
      <Box sx={{ textAlign: "center", mt: 4 }}>
        <Button variant="contained" sx={{ bgcolor: "#666", color: "#fff" }}>
          BE THE FIRST TO WRITE A REVIEW
        </Button>
      </Box>
    </Box>
  )
}

export default ReviewsTab