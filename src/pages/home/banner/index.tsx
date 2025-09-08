import React from "react"
import { Box } from "@mui/material"

// Import du composant BannerSlider (ou Banner si tu veux juste une bannière)
import BannerSlider from "@components/banners"

// Import des images depuis assets
import bannerFemme from "@assets/images/banners/homme.jpg"
import bannerHomme from "@assets/images/banners/femme.jpg"
import bannerEnfant from "@assets/images/banners/enfant.png"
import bannerCollection from "@assets/images/banners/collection.jpg"

const HomeBanner: React.FC = () => {
  const banners = [
    { id: 1, image: bannerFemme, title: "Collection Femme" },
    { id: 2, image: bannerHomme, title: "Collection Homme" },
    { id: 3, image: bannerEnfant, title: "Collection Enfant" },
    { id: 4, image: bannerCollection, title: "Nouvelle Collection 2025" },
  ]

  return (
    <Box sx={{ mb: 2 }}>
      <BannerSlider banners={banners} />
    </Box>
  )
}

export default HomeBanner
