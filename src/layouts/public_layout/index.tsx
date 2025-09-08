import Box from "@mui/material/Box"
import React from "react"
import LanguageSelector from "@components/language_selector"
import styles from "./styles"
import PublicCarousel from "./sub_components/public_carousel"
import { LIGHT_BLUE } from "@constants/colors"
import Image from "@components/image"
import { useLocation } from "react-router-dom"

export default function PublicLayout(props: {
  children: React.ReactNode | React.ReactNode[]
}) {
  const location = useLocation()
  const isDetailProductPage = location.pathname.startsWith("/public/product/")
  return (
    <Box {...props} sx={styles.container}>
      {/* <UrlChecker /> */}
      <Box
        sx={{
          display: "flex",
          width: "100%",
          height: "100%",
          justifyContent: "center",
          alignItems: "flex-start",
          bgcolor: "#fff"
        }}
      >
        <Box sx={styles.contextContainer}>
          <Box sx={styles.headerContainer}>
            <Image
              src="https://res.cloudinary.com/drgxazzk5/image/upload/v1745830928/categories/logo-1.png"
              alt="Logo"
              sx={{ height: "80px", width: "auto" }}
            />
            <Box mt={2}>
              <LanguageSelector />
            </Box>
          </Box>
          <Box sx={styles.outletContainer}>{props.children}</Box>
        </Box>
      </Box>
      {!isDetailProductPage && (
        <Box
          sx={{
            display: "flex",
            width: "100%",
            height: "100%",
            justifyContent: "center",
            alignItems: "flex-start",
            background: LIGHT_BLUE,
            "@media(max-width: 1080px)": {
              display: "none"
            }
          }}
        >
          <Box sx={styles.carouselContainer}>
            <PublicCarousel />
          </Box>
        </Box>
      )}
    </Box>
  )
}
