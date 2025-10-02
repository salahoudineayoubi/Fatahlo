import { SxProps, Theme } from "@mui/material"

export const paperStyle: SxProps<Theme> = {
  p: 3,
  mb: 3,
  bgcolor: "background.default",
  borderRadius: 3,
}

export const listPaperStyle: SxProps<Theme> = {
  p: 3,
  bgcolor: "background.default",
  borderRadius: 3,
}

export const categoryItemStyle: SxProps<Theme> = {
  bgcolor: "background.paper",
  borderRadius: 2,
  mb: 2,
  px: 2,
  py: 1.5,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
}

export const subCategoryBoxStyle: SxProps<Theme> = {
  pl: 4,
  mt: 1,
  bgcolor: (theme) => theme.palette.mode === "dark" ? "#232323" : "grey.100",
  borderRadius: 2,
  py: 2,
}

export const subCategoryTitleStyle: SxProps<Theme> = {
  fontSize: 14,
  fontWeight: 600,
  mb: 1,
  color: (theme) => theme.palette.mode === "dark" ? "grey.300" : "grey.700",
}

export const subCategoryInputStyle: SxProps<Theme> = {
  bgcolor: "background.paper",
  borderRadius: 1,
  "& .MuiInputBase-root": { bgcolor: "background.paper" },
  flex: 1,
}

export const addSubBtnStyle: SxProps<Theme> = {
  fontWeight: 600,
  borderRadius: 2,
  bgcolor: (theme) => theme.palette.mode === "dark" ? "grey.900" : "grey.100",
  color: (theme) => theme.palette.mode === "dark" ? "grey.100" : "grey.900",
  boxShadow: 0,
  "&:hover": {
    bgcolor: (theme) => theme.palette.mode === "dark" ? "grey.800" : "grey.200",
  },
}

export const iconBtnStyle: SxProps<Theme> = {
  ml: 1,
}