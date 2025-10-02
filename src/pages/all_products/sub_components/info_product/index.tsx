import React from "react";
import { Typography } from "@mui/material";

interface ProductInfoProps {
  title: string;
  category?: string;
  description?: string;
}

const ProductInfo: React.FC<ProductInfoProps> = ({ title, category, description }) => (
  <>
    <Typography
      variant="subtitle1"
      fontWeight={600}
      gutterBottom
      sx={{
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap",
        mb: 0.5,
        fontSize: 16,
      }}
    >
      {title}
    </Typography>
    {category && (
      <Typography
        variant="caption"
        color="text.secondary"
        sx={{
          display: "block",
          mt: 0.5,
          fontSize: 13,
        }}
      >
        {category}
      </Typography>
    )}
    {description && (
      <Typography
        variant="body2"
        color="text.secondary"
        sx={{
          mt: 0.5,
          fontSize: 13,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}
      >
        {description}
      </Typography>
    )}
  </>
);


export default ProductInfo;
