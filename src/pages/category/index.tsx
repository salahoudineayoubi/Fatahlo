import React from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@apollo/client";
import { GET_CJ_PRODUCTS } from "../../api/apollo/endpoints/cj/products";
import { Box, Typography } from "@mui/material";
import LoadingScreen from "@components/loading_screen";

export default function CJCategoryDetailPage() {
  const { id } = useParams();
  const { data, loading } = useQuery(GET_CJ_PRODUCTS, {
    variables: {
      pageNum: 1,
      pageSize: 20,
      categoryId: id,
    },
  });

  const products = data?.cjProducts?.list || [];

  return (
    <LoadingScreen loading={loading}>
      <Box sx={{ p: 3 }}>
        <Typography variant="h4" fontWeight={700} mb={3}>
          Category Products
        </Typography>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
          {products.map((product: any) => (
            <Box
              key={product.pid}
              sx={{
                width: { xs: "100%", sm: "48%", md: "31%" },
                border: "1px solid #eee",
                borderRadius: 2,
                p: 2,
                mb: 2,
                boxSizing: "border-box",
                background: "#fff",
              }}
            >
              <Typography fontWeight={600}>{product.productName}</Typography>
              <Typography fontSize={14} color="text.secondary">
                SKU: {product.productSku}
              </Typography>
            </Box>
          ))}
          {products.length === 0 && (
            <Typography color="text.secondary" mt={2}>
              No products in this category.
            </Typography>
          )}
        </Box>
      </Box>
    </LoadingScreen>
  );
}