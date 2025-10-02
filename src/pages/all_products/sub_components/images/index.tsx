import React from "react";
import { Box, CardMedia } from "@mui/material";

interface ProductImageProps {
  images?: string[];
  title: string;
}

const ProductImage: React.FC<ProductImageProps> = ({ images, title }) => (
  <Box sx={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", borderRadius: 8 }}>
    {images && images.length > 0 && (
      <CardMedia
        component="img"
        image={images[0]}
        alt={title}
        sx={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    )}
  </Box>
);

export default ProductImage;