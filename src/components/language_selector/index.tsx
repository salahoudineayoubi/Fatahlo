import KeyboardArrowDownOutlined from "@mui/icons-material/KeyboardArrowDownOutlined"
import { Stack } from "@mui/material"
import Button from "@mui/material/Button"
import Card from "@mui/material/Card"
import MenuItem from "@mui/material/MenuItem"
import Popover from "@mui/material/Popover"
import React, { useState } from "react"

import useTranslate from "../../hooks/use_translate"
import styles from "./styles"

type LanguageKey = "en" | "fr" | "tr" | "ar" | "sw" | "sp" | "de" | "zh" | "jp"

const LANGUAGES: { key: LanguageKey; label: string }[] = [
  { key: "en", label: "English" },
  { key: "fr", label: "Français" },
  { key: "tr", label: "Türkçe" },
  { key: "ar", label: "العربية" },
  { key: "sw", label: "Swahili" },
  { key: "sp", label: "Español" },
  { key: "de", label: "Deutsch" },
  { key: "zh", label: "中文" },
  { key: "jp", label: "日本語" },
]

export default function LanguageSelector() {
  const { currentLanguage, changeLanguage } = useTranslate()

  const selectedLangLabel = LANGUAGES.find(l => l.key === currentLanguage)?.label || "Language"

  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null)

  function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
    setAnchorEl(event.currentTarget)
  }

  function handleClose() {
    setAnchorEl(null)
  }

  function handleClickOption(newKey: LanguageKey) {
    return () => {
      changeLanguage(newKey)
      handleClose()
    }
  }

  return (
    <>
      <Button
        color="secondary"
        onClick={handleClick}
        sx={styles.buttonContainer}
      >
        {selectedLangLabel}
        <KeyboardArrowDownOutlined color="disabled" fontSize="small" />
      </Button>
      <Popover
        open={!!anchorEl}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "center"
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "center"
        }}
      >
        <Card>
          {LANGUAGES.map(lang => (
            <MenuItem key={lang.key} value={lang.key} onClick={handleClickOption(lang.key)}>
              {lang.label}
            </MenuItem>
          ))}
        </Card>
      </Popover>
    </>
  )
}
