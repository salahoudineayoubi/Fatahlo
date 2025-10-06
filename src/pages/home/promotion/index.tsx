import React from "react"
import { Box, Typography, Card, CardContent, IconButton } from "@mui/material"
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder"
import FavoriteIcon from "@mui/icons-material/Favorite"
import { useQuery } from "@apollo/client"
import { GET_CJ_PRODUCTS } from "../../../api/apollo/endpoints/cj/products"
import LoadingScreen from "@components/loading_screen"
import { useNavigate } from "react-router-dom"

const PAGE_SIZE = 15

const Promotion: React.FC = () => {
  const [page, setPage] = React.useState(1)
  const [products, setProducts] = React.useState<any[]>([])
  const [favorites, setFavorites] = React.useState<string[]>([])
  const navigate = useNavigate()

  const { data, loading, error, fetchMore } = useQuery(GET_CJ_PRODUCTS, {
    variables: { pageNum: 1, pageSize: PAGE_SIZE },
    notifyOnNetworkStatusChange: true,
  })

  React.useEffect(() => {
    if (data?.cjProducts?.list && page === 1) {
      setProducts(data.cjProducts.list)
    }
  }, [data, page])

  React.useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 200 &&
        !loading
      ) {
        handleLoadMore()
      }
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [page, loading])

  const handleLoadMore = async () => {
    const nextPage = page + 1
    const res = await fetchMore({
      variables: { pageNum: nextPage, pageSize: PAGE_SIZE },
    })
    const newProducts = res.data?.cjProducts?.list || []
    if (newProducts.length > 0) {
      setProducts((prev) => [...prev, ...newProducts])
      setPage(nextPage)
    }
  }

  const toggleFavorite = (id: string) =>
    setFavorites((favs) =>
      favs.includes(id) ? favs.filter((f) => f !== id) : [...favs, id]
    )

  return (
    <LoadingScreen loading={loading && page === 1}>
      <Box sx={{ width: "100%", py: 4 }}>
        <Typography
          variant="h4"
          align="center"
          sx={{ fontWeight: 700, mb: 3, letterSpacing: 1 }}
        >
          PROMOTION
        </Typography>
        {error && (
          <Typography align="center" color="error">
            {error.message}
          </Typography>
        )}
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            flexWrap: "wrap",
            justifyContent: "flex-start",
            alignItems: "flex-start",
            gap: 2,
          }}
        >
          {products.map((product: any) => (
            <Card
              key={product.pid}
              onClick={() => navigate(`/details-products/details/${product.pid}`)}
              sx={{
                width: 220,
                height: "100%",
                minWidth: 0,
                maxWidth: "90vw",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-end",
                backgroundColor: "transparent",
                boxShadow: "none",
                border: "1px solid #e0e0e0",
                p: 1,
                cursor: "pointer",
              }}
            >
              <Box
                component="img"
                src={product.productImage}
                alt={product.productNameEn || product.productName}
                sx={{
                  width: "100%",
                  height: 140,
                  objectFit: "cover",
                  borderRadius: 2,
                  mb: 1,
                  bgcolor: "#f5f5f5"
                }}
              />
              <IconButton
                onClick={e => {
                  e.stopPropagation();
                  toggleFavorite(product.pid);
                }}
                sx={{ alignSelf: "flex-end", m: 0.5, p: 0.5 }}
              >
                {favorites.includes(product.pid) ? (
                  <FavoriteIcon color="error" fontSize="small" />
                ) : (
                  <FavoriteBorderIcon fontSize="small" />
                )}
              </IconButton>
              <CardContent sx={{ width: "100%", pt: 0.5, pb: "8px", px: "8px" }}>
                <Typography
                  variant="subtitle1"
                  fontWeight={700}
                  sx={{ mb: 0.5, fontSize: 15 }}
                >
                  {product.productNameEn || product.productName}
                </Typography>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ mb: 0.5, fontSize: 12 }}
                >
                  {product.categoryName}
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 1, fontSize: 12 }}
                >
                  SKU: {product.productSku}
                </Typography>
                <Typography
                  variant="body2"
                  color="text.primary"
                  sx={{ fontWeight: 700 }}
                >
                  {product.sellPrice ? `${product.sellPrice} $` : ""}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>
    </LoadingScreen>
  )
}

export default Promotion