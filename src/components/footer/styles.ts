import { SxProps } from "@mui/material";

export const footerBoxSx: SxProps = {
  background: "#fff",
  color: "#222",
  px: { xs: 2, md: 0 },
  pt: 6,
  pb: 0,
  borderTop: "1px solid #ececec",
};

export const gridBoxSx: SxProps = {
  display: "grid",
  gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "repeat(4, 1fr)" },
  gap: { xs: 4, md: 8 },
  maxWidth: 1400,
  mx: "auto",
  mb: 2,
  alignItems: "flex-start",
};

export const columnTitleSx: SxProps = {
  fontWeight: 700,
  fontSize: 16,
  mb: 2,
};

export const linkListSx: SxProps = {
  listStyle: "none",
  p: 0,
  m: 0,
};

export const linkItemSx: SxProps = {
  color: "#222",
  textDecoration: "none",
  fontSize: 15,
  display: "block",
  mb: 1,
  "&:hover": { color: "#FF8800" },
};

export const socialBoxSx: SxProps = {
  display: "flex",
  gap: 1,
  mb: 2,
  mt: 1,
  "& .MuiIconButton-root": {
    color: "#222",
    bgcolor: "#f5f5f5",
    border: "1px solid #ececec",
    p: 1,
    transition: "background 0.2s, color 0.2s",
  },
  "& .MuiIconButton-root[aria-label='Facebook']:hover": {
    bgcolor: "#1877f2",
    color: "#fff",
  },
  "& .MuiIconButton-root[aria-label='Twitter']:hover": {
    bgcolor: "#1da1f2",
    color: "#fff",
  },
  "& .MuiIconButton-root[aria-label='Instagram']:hover": {
    bgcolor: "#e4405f",
    color: "#fff",
  },
  "& .MuiIconButton-root[aria-label='LinkedIn']:hover": {
    bgcolor: "#0077b5",
    color: "#fff",
  },
};

export const paymentIconsBoxSx: SxProps = {
  display: "flex",
  flexWrap: "nowrap",
  gap: 2,
  alignItems: "center",
  mt: 2,
  mb: 1,
  overflowX: "auto",
  py: 1,
  px: 0.5,
  minHeight: 54,
};

export const paymentIconSx: SxProps = {
  background: "#fff",
  p: 0.5,
  borderRadius: 1,
  border: "1px solid #ececec",
  minWidth: 70,
  minHeight: 40,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  mx: 0.5,
};

export const bottomBoxSx: SxProps = {
  maxWidth: 1400,
  mx: "auto",
  display: "flex",
  flexDirection: { xs: "column", md: "row" },
  justifyContent: "space-between",
  alignItems: "center",
  gap: 2,
  pt: 2,
  pb: 2,
};

export const copyrightSx: SxProps = {
  fontSize: 14,
  color: "#888",
};

export const bottomLinkSx: SxProps = {
  color: "#888",
  textDecoration: "none",
  fontSize: 14,
  px: 1,
  "&:hover": { color: "#FF8800" },
};
