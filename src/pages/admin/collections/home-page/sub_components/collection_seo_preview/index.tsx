import React from "react";
import { Box, Typography, Link, Paper } from "@mui/material";

type CollectionSeoPreviewProps = {
  value: { title: string; url: string; desc: string }
}

const CollectionSeoPreview: React.FC<CollectionSeoPreviewProps> = ({ value }) => (
  <Box>
    <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 2 }}>
      Aperçu sur les moteurs de recherche
    </Typography>
    <Paper variant="outlined" sx={{ p: 2, bgcolor: "background.default" }}>
      <Typography variant="body2" color="text.secondary">
        My Store
      </Typography>
      <Typography variant="caption" color="text.secondary">
        https://mjgybc-gt.myshopify.com/collections/{value.url || "frontpage"}
      </Typography>
      <Box>
        <Link href="#" underline="hover" variant="body1" color="primary">
          {value.title || "Titre de la collection"}
        </Link>
      </Box>
      <Typography variant="body2" color="text.secondary" mt={1}>
        {value.desc || "Ajoutez une description pour améliorer le SEO de cette collection."}
      </Typography>
    </Paper>
  </Box>
);

export default CollectionSeoPreview;