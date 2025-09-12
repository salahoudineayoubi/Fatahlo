import React from "react";
import { Box, Typography, Link, Paper } from "@mui/material";

const CollectionSeoPreview: React.FC = () => (
  <Box>
    <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 2 }}>
      Aperçu sur les moteurs de recherche
    </Typography>
    <Paper variant="outlined" sx={{ p: 2, bgcolor: "background.default" }}>
      <Typography variant="body2" color="text.secondary">
        My Store
      </Typography>
      <Typography variant="caption" color="text.secondary">
        https://mjgybc-gt.myshopify.com › collections › frontpage
      </Typography>
      <Box>
        <Link href="#" underline="hover" variant="body1" color="primary">
          Home page
        </Link>
      </Box>
    </Paper>
  </Box>
);

export default CollectionSeoPreview;