import React, { useState } from "react"
import { Box, Stack, useMediaQuery, useTheme } from "@mui/material"
import { SearchBar } from "../searchBar"
import Cart from "./sub_components/cart"
import UserMenu from "./sub_components/UserMenu"
import LanguageSelector from "@components/language_selector"
import { PRIMARY } from "@constants/colors"
import type { SxProps } from "@mui/material"
import Logo from "@components/logo"
import useTranslate from "@hooks/use_translate"
import Banner from "./sub_components/banner"

const container: SxProps = {
  width: "100%",
  background: PRIMARY,
  zIndex: 98,
}

export default function Header() {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"))
  const isTablet = useMediaQuery(theme.breakpoints.between("sm", "lg"))
  const isDesktop = useMediaQuery(theme.breakpoints.up("lg"))
  const [selectedCountry, setSelectedCountry] = useState("CI")
  const { translate } = useTranslate()
  const [value, setValue] = React.useState("men")
  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    setValue(newValue)
  }

  return (
    <>
      {/* Banner fixe */}
      <Banner />

      {/* Header avec padding-top pour ne pas être masqué par le banner */}
      <Stack sx={{ ...container, pt: "5px" }}>
        {isMobile ? (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              px: 2,
              py: 1,
              gap: 1,
            }}
          >
            <Logo />
            <SearchBar options={[]} />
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
          </Box>
        ) : isTablet ? (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              px: 3,
              py: 1,
              gap: 2,
            }}
          >
            <Logo />
            <SearchBar options={[]} />
            <Box sx={{ display: "flex", gap: 2 }}>
              <UserMenu />
              <Cart />
              <LanguageSelector />
            </Box>
          </Box>
        ) : (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              px: 8,
              py: 2,
              gap: 4,
            }}
          >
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
