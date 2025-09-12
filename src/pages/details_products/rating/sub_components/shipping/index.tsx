import React from "react"
import { Box, Typography, List, ListItem, ListItemText } from "@mui/material"

const ShippingTab: React.FC = () => (
  <Box sx={{ maxWidth: 800, mx: "auto", mt: 2 }}>
    <Typography variant="subtitle1" sx={{ mb: 1 }}>
      Return Policy:
    </Typography>
    <List dense sx={{ pl: 2 }}>
      <ListItem disableGutters>
        <ListItemText primary="Return products within 30 days with the packing slip." />
      </ListItem>
      <ListItem disableGutters>
        <ListItemText primary="Customers must coordinate and pay for return shipping." />
      </ListItem>
      <ListItem disableGutters>
        <ListItemText primary="Refunds will be issued in the original payment method. Shipping and handling charges are non-refundable." />
      </ListItem>
      <ListItem disableGutters>
        <ListItemText primary="After 30 days, refer to the manufacturer’s warranty." />
      </ListItem>
      <ListItem disableGutters>
        <ListItemText primary="Contact Brookstone Customer Care at 1-888-454-9752 with questions." />
      </ListItem>
      <ListItem disableGutters>
        <ListItemText primary="Some items are final sale and non-refundable, including personalized items and personal care products (e.g., pillows, sock-wear)." />
      </ListItem>
      <ListItem disableGutters>
        <ListItemText primary="Unopened/sealed items are returnable." />
      </ListItem>
      <ListItem disableGutters>
        <ListItemText primary="For Brookstone items purchased from other sellers, returns must be handled by the place of purchase." />
      </ListItem>
    </List>
  </Box>
)

export default ShippingTab