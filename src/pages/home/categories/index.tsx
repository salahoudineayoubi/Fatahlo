import React, { useState, useEffect } from "react"
import { Box, Typography, Button, Drawer, List, ListItem, ListItemAvatar, Avatar, ListItemText, IconButton, useMediaQuery } from "@mui/material"
import { useQuery } from "@apollo/client"
import { GET_CATEGORIES } from "../../../api/apollo/endpoints/category"
import { GET_PRODUCTS } from "../../../api/apollo/endpoints/products"
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft"
import ChevronRightIcon from "@mui/icons-material/ChevronRight"
import { useTheme } from "@mui/material/styles"

type Category = { id: string; name: string; image: string; slug?: string }

export default function CategoriesShowcase() {
  const { data, loading } = useQuery(GET_CATEGORIES)
  const { data: productsData, loading: loadingProducts } = useQuery(GET_PRODUCTS)
  const categories: Category[] = data?.categories?.map((cat: any) => ({
    id: cat._id,
    name: cat.name,
    image: cat.image,
    slug: cat.slug,
  })) || []

  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrollIndex, setScrollIndex] = useState(0)
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"))
  const visibleCount = isMobile ? 4 : categories.length

  // Auto-slide effect for mobile
  useEffect(() => {
    if (!isMobile || categories.length <= visibleCount) return
    const interval = setInterval(() => {
      setScrollIndex(prev =>
        prev >= categories.length - visibleCount ? 0 : prev + 1
      )
    }, 2500)
    return () => clearInterval(interval)
  }, [isMobile, categories.length, visibleCount])

  const handlePrev = () => setScrollIndex(i => Math.max(i - 1, 0))
  const handleNext = () => setScrollIndex(i => Math.min(i + 1, categories.length - visibleCount))

  if (loading) return null

  const displayedCategories = isMobile
    ? categories.slice(scrollIndex, scrollIndex + visibleCount)
    : categories

  return (
    <Box sx={{ width: "100%", py: 3, bgcolor: "background.paper" }}>
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", mb: 3 }}>
        <Typography
          variant="h5"
          align="center"
          sx={{ fontWeight: 700, letterSpacing: 1, flex: 1 }}
        >
          What are you shopping for today?
        </Typography>
        <Button
          variant="text"
          sx={{ ml: 2, fontWeight: 600, color: "primary.main" }}
          onClick={() => setDrawerOpen(true)}
        >
          View All Categories
        </Button>
      </Box>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 1,
          px: { xs: 1, sm: 2 },
        }}
      >
        {isMobile && (
          <IconButton
            onClick={handlePrev}
            disabled={scrollIndex === 0}
            sx={{
              bgcolor: "background.paper",
              border: "1px solid #eee",
              mr: 1,
              "&:hover": { bgcolor: "grey.100" }
            }}
          >
            <ChevronLeftIcon />
          </IconButton>
        )}
        <Box
          sx={{
            display: "flex",
            gap: { xs: 2, sm: 4 },
            flexWrap: "nowrap",
            overflow: "hidden",
            width: isMobile ? 320 : "auto",
            transition: "all 0.3s",
          }}
        >
          {displayedCategories.map(cat => (
            <Box
              key={cat.id}
              component="a"
              href={`/categories/${cat.slug || cat.id}`}
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textDecoration: "none",
                minWidth: 80,
                maxWidth: 110,
                mx: 1,
              }}
            >
              <Box
                component="img"
                src={cat.image}
                alt={cat.name}
                sx={{
                  width: 70,
                  height: 70,
                  borderRadius: "50%",
                  objectFit: "cover",
                  boxShadow: 2,
                  border: "3px solid #f5f5f5",
                  mb: 1,
                  bgcolor: "grey.100",
                  transition: "box-shadow 0.2s",
                  "&:hover": { boxShadow: 4 },
                }}
                loading="lazy"
              />
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 500,
                  color: "text.primary",
                  textAlign: "center",
                  maxWidth: 90,
                  whiteSpace: "normal",
                  lineHeight: 1.2,
                }}
              >
                {cat.name}
              </Typography>
            </Box>
          ))}
        </Box>
        {isMobile && (
          <IconButton
            onClick={handleNext}
            disabled={scrollIndex >= categories.length - visibleCount}
            sx={{
              bgcolor: "background.paper",
              border: "1px solid #eee",
              ml: 1,
              "&:hover": { bgcolor: "grey.100" }
            }}
          >
            <ChevronRightIcon />
          </IconButton>
        )}
      </Box>
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{ sx: { width: 340, pt: 2 } }}
      >
        <Box sx={{ px: 2, pb: 2 }}>
          <Typography variant="h6" fontWeight={700} mb={2}>All Categories</Typography>
          <List>
            {categories.map(cat => (
              <ListItem
                key={cat.id}
                component="a"
                href={`/categories/${cat.slug || cat.id}`}
                sx={{
                  borderRadius: 2,
                  mb: 0.5,
                  cursor: "pointer",
                  transition: "background 0.2s",
                  "&:hover": { bgcolor: "grey.100" },
                }}
              >
                <ListItemAvatar>
                  <Avatar
                    src={cat.image}
                    alt={cat.name}
                    sx={{ width: 36, height: 36, mr: 1, bgcolor: "grey.50" }}
                    variant="rounded"
                  />
                </ListItemAvatar>
                <ListItemText primary={cat.name} />
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </Box>
  )
}