import React from "react"
import { Box } from "@mui/material"
import BannerSlider from "@components/banners"
import bannerFemme from "@assets/images/banners/homme.jpg"
import bannerHomme from "@assets/images/banners/homme.jpg"
import bannerEnfant from "@assets/images/banners/homme.jpg"
import bannerCollection from "@assets/images/banners/homme.jpg"

const HomeBanner: React.FC = () => {
  const banners = [
    { id: 1, image: bannerFemme, title: "Collection Femme", link: "/categories/femmes" },
    { id: 2, image: bannerHomme, title: "Collection Homme", link: "/categories/hommes" },
    { id: 3, image: bannerEnfant, title: "Collection Enfant", link: "/categories/enfants" },
    { id: 4, image: bannerCollection, title: "Nouvelle Collection 2025", link: "/products" },
  ]
  return (
    <Box sx={{ width: "100%", mb: 2, overflow: "hidden" }}>
      <BannerSlider banners={banners} />
    </Box>
  )
}

export default HomeBanner