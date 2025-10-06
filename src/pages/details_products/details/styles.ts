import { SxProps, Theme } from "@mui/material"

// Structure générale
export const rootBox: SxProps<Theme> = {
  minHeight: "100vh",
  width: "100vw",
  display: "flex",
  flexDirection: "column",
  bgcolor: "#fafbfc",
}

export const mainBox: SxProps<Theme> = {
  flex: 1,
  width: "100%",
  maxWidth: 1400,
  mx: "auto",
  pt: { xs: 2, md: 6 },
  pb: 0,
  px: { xs: 1, sm: 2, md: 4 },
}

// Layout principal : galerie à gauche, infos à droite
export const flexRow: SxProps<Theme> = {
  display: "flex",
  flexDirection: { xs: "column", md: "row" },
  gap: 4,
  alignItems: "flex-start",
  width: "100%",
}

// Colonne galerie images
export const leftCol: SxProps<Theme> = {
  flex: 1,
  display: "flex",
  flexDirection: "column",
  gap: 2,
  p: 0,
  width: "100%",
}

// Miniatures (desktop)
export const thumbnailsBox: SxProps<Theme> = {
  display: { xs: "none", md: "block" },
  mr: 2,
}

// Image principale
export const mainImageBox: SxProps<Theme> = {
  flex: 1,
  minWidth: 0,
  maxWidth: { xs: "100vw", md: 450 },
  position: "relative",
  p: 0,
}

// Image cliquable (zoom)
export const imageClickable: SxProps<Theme> = {
  cursor: "pointer",
  p: 0,
}

// Boutons slide (mobile)
export const mobileSlideBtns: SxProps<Theme> = {
  display: { xs: "flex", md: "none" },
  justifyContent: "space-between",
  alignItems: "center",
  width: "100vw",
  position: "absolute",
  bottom: 8,
  left: 0,
  px: 2,
  zIndex: 10,
}

// Colonne infos produit
export const rightCol: SxProps<Theme> = {
  maxWidth: 500,
  p: 3,
  width: "100%",
  display: "flex",
  flexDirection: "column",
  gap: 2,
}

// Section tabs (description, avis, etc.)
export const tabsBox: SxProps<Theme> = {
  mt: 6,
  p: 3,
}

// Modal image zoom
export const modalBox: SxProps<Theme> = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "90vw",
  height: "100vh",
  bgcolor: "rgba(0,0,0,0.9)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}