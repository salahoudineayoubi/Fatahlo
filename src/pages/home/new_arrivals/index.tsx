import React from "react"
import { Box, Typography, Card, CardContent, Button } from "@mui/material"
import Link from "@components/link"
import { useQuery } from "@apollo/client"
import { GET_CJ_PRODUCTS } from "../../../api/apollo/endpoints/cj/products"
import LoadingScreen from "@components/loading_screen"

type Arrival = {
  id: string
  image: string
  title: string
  subtitle: string
  link: string
  linkLabel: string
  category?: string
  sku?: string
  price?: string
}

const NewArrivals: React.FC = () => {
  const { data, loading } = useQuery(GET_CJ_PRODUCTS, {
    variables: { pageNum: 1, pageSize: 4 }
  });

  const arrivals: Arrival[] = (data?.cjProducts?.list || []).map((p: any) => ({
    id: p.pid,
    image: p.productImage,
    title: p.productNameEn || p.productName,
    subtitle: `Découvrez notre nouveauté : ${p.productNameEn || p.productName}`,
    link: `/cj-product/${p.pid}`,
    linkLabel: "VOIR LE PRODUIT",
    category: p.categoryName,
    sku: p.productSku,
    price: p.sellPrice ? `${p.sellPrice} $` : "",
  }));

  return (
    <LoadingScreen loading={loading}>
      <Box sx={{ width: "100%", py: 4 }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mb: 4,
            position: "relative",
          }}
        >
          <Typography
            variant="h4"
            align="center"
            sx={{
              fontWeight: 700,
              letterSpacing: 1,
              flex: 1,
              textAlign: "center",
            }}
          >
            NEW ARRIVALS
          </Typography>
          <Box sx={{ position: "absolute", right: 0 }}>
            <Link
              href="/all-products"
              bold
              sx={{
                fontSize: 16,
                ml: 2,
                cursor: "pointer",
                color: "primary.main",
                px: 2,
                py: 1,
                borderRadius: 2,
                transition: "background 0.2s",
                "&:hover": { background: "#f5f5f5" },
              }}
            >
              View All
            </Link>
          </Box>
        </Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "flex-start",
            gap: 2,
          }}
        >
          {arrivals.map((item: Arrival) => (
            <Card
              key={item.id}
              sx={{
                width: 320,
                maxWidth: "90vw",
                minWidth: 0,
                mx: "auto",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-end",
                backgroundColor: "transparent",
                boxShadow: "none",
                border: "1px solid #e0e0e0",
                p: 1,
                borderRadius: 3,
                overflow: "hidden",
                position: "relative",
                height: { xs: 320, sm: 380, md: 420 },
                justifyContent: "flex-end",
              }}
            >
              <Box
                component="img"
                src={item.image}
                alt={item.title}
                sx={{
                  width: "100%",
                  height: 140,
                  objectFit: "cover",
                  borderRadius: 2,
                  mb: 1,
                  bgcolor: "#f5f5f5",
                  position: "absolute",
                  top: 0,
                  left: 0,
                  zIndex: 1,
                  minWidth: 0
                }}
              />
              <CardContent
                sx={{
                  position: "relative",
                  zIndex: 2,
                  p: 3,
                  color: "#fff",
                  background: "linear-gradient(180deg,rgba(0,0,0,0.05) 40%,rgba(0,0,0,0.7) 100%)",
                  textAlign: "left",
                  mt: "auto",
                  minWidth: 0,
                  width: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                }}
              >
                <Typography variant="h5" sx={{ fontWeight: 600, mb: 1, wordBreak: 'break-word' }}>
                  {item.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5, fontSize: 12 }}>
                  {item.category}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontSize: 12 }}>
                  SKU: {item.sku}
                </Typography>
                <Typography variant="body2" color="text.primary" sx={{ fontWeight: 700 }}>
                  {item.price}
                </Typography>
                <Typography variant="body1" sx={{ mb: 2, wordBreak: 'break-word' }}>
                  {item.subtitle}
                </Typography>
                <Button
                  component="a"
                  href={item.link}
                  variant="contained"
                  color="secondary"
                  sx={{ fontWeight: 600, bgcolor: "#fff", color: "#222", '&:hover': { bgcolor: "#f5f5f5" } }}
                >
                  {item.linkLabel}
                </Button>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>
    </LoadingScreen>
  )
}

export default NewArrivals