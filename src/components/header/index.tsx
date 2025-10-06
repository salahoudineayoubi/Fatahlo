import React, { useState } from "react"
import { Box, Stack, useMediaQuery, useTheme, IconButton } from "@mui/material"
import { SearchBar } from "../searchBar"
import Cart from "./sub_components/cart"
import UserMenu from "./sub_components/UserMenu"
import LanguageSelector from "@components/language_selector"
import { HEADER_BG, PRIMARY } from "@constants/colors"
import type { SxProps } from "@mui/material"
import Logo from "@components/logo"
// import Banner from "./sub_components/banner"
import SearchIcon from "@mui/icons-material/Search"

const container: SxProps = {
  width: "100%",
  background: "#fff",
  zIndex: 98,
  boxShadow: { xs: 1, md: 0 },
}

export default function Header() {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"))
  const isTablet = useMediaQuery(theme.breakpoints.between("sm", "lg"))
  const [showSearch, setShowSearch] = useState(false)

  return (
    <>
      {/* <Banner /> */}
      <Stack sx={container}>
        {isMobile ? (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "stretch",
              px: 2,
              py: 0.5,
              gap: 0.5,
              width: "100%",
              bgcolor: "#fff",
            }}
          >
            {showSearch ? (
              <Box sx={{ width: "100%", mt: 1 }}>
                <SearchBar
                  options={[]}
                  sx={{ width: "100%" }}
                  onBlur={() => setShowSearch(false)}
                />
              </Box>
            ) : (
              <>
                {/* Ligne logo + search icon */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: "100%",
                    minHeight: 48,
                  }}
                >
                  <Logo />
                  <IconButton onClick={() => setShowSearch(true)}>
                    <SearchIcon sx={{ color: "#111", fontSize: 26 }} />
                  </IconButton>
                </Box>
                {/* Menus sous la ligne logo+search */}
                <Box
                  sx={{
                    display: "flex",
                    gap: 2,
                    justifyContent: "center",
                    width: "100%",
                    mt: 1,
                  }}
                >
                  <UserMenu />
                  <Cart />
                  <LanguageSelector />
                </Box>
              </>
            )}
          </Box>
        ) : isTablet ? (
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", px: 3, py: 1, gap: 2 }}>
            <Logo />
            <SearchBar options={[]} />
            <Box sx={{ display: "flex", gap: 2 }}>
              <UserMenu />
              <Cart />
              <LanguageSelector />
            </Box>
          </Box>
        ) : (
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", px: 8, py: 2, gap: 4 }}>
            <Logo />
            <SearchBar options={[]} />
            <Box sx={{ display: "flex", gap: 3 }}>
              <UserMenu />
              <Cart />
              <LanguageSelector />
            </Box>
          </Box>
        )}
      </Stack>
    </>
  )
}