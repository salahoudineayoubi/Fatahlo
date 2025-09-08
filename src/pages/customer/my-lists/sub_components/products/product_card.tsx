import React from "react";
import {
  Card,
  Box,
  CardMedia,
  IconButton,
  Menu,
  MenuItem,
  Tooltip,
  Typography,
  CardContent,
  Button,
} from "@mui/material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import ChatIcon from "@mui/icons-material/Chat";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import useTranslate from "@hooks/use_translate";

type ProductCardProps = {
  prod: any;
  idx: number;
  theme: any;
  onMenuOpen: (e: React.MouseEvent<HTMLElement>, idx: number) => void;
  onMenuClose: () => void;
  anchorEl: HTMLElement | null;
  open: boolean;
  setDeleteIdx: (idx: number) => void;
  setDeleteOpen: (open: boolean) => void;
};

export default function ProductCard({
  prod,
  idx,
  theme,
  onMenuOpen,
  onMenuClose,
  anchorEl,
  open,
  setDeleteIdx,
  setDeleteOpen,
}: ProductCardProps) {
  const t = useTranslate();

  return (
    <Card
      sx={{
        width: 260,
        borderRadius: 3,
        boxShadow: 2,
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        minHeight: 370,
        position: "relative",
        bgcolor:
          theme.palette.mode === "dark"
            ? theme.palette.background.paper
            : "#fff",
      }}
    >
      <Box sx={{ position: "relative" }}>
        {"invalid" in prod && prod.invalid ? (
          <Box
            sx={{
              height: 180,
              bgcolor:
                theme.palette.mode === "dark"
                  ? theme.palette.grey[800]
                  : "grey.400",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              borderTopLeftRadius: 12,
              borderTopRightRadius: 12,
            }}
          >
            <Typography color="white" sx={{ mb: 1 }}>
              <DeleteOutlineIcon fontSize="large" />
            </Typography>
            <Typography color="white" fontWeight={600}>
              {t.translate("invalid", "Invalide")}
            </Typography>
          </Box>
        ) : (
          <>
            <CardMedia
              component="img"
              height="180"
              image={prod.images[0]}
              alt={prod.name}
              sx={{
                objectFit: "cover",
                borderTopLeftRadius: 12,
                borderTopRightRadius: 12,
              }}
            />
            <IconButton
              sx={{
                position: "absolute",
                top: 8,
                right: 8,
                bgcolor: theme.palette.background.paper,
                "&:hover": { bgcolor: theme.palette.action.hover },
              }}
              size="small"
              onClick={(e) => onMenuOpen(e, idx)}
            >
              <MoreVertIcon />
            </IconButton>
            <Menu
              anchorEl={anchorEl}
              open={open}
              onClose={onMenuClose}
              anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
              transformOrigin={{ vertical: "top", horizontal: "right" }}
            >
              <MenuItem onClick={onMenuClose}>
                {t.translate("contact_supplier", "Contacter le fournisseur")}
              </MenuItem>
              <MenuItem onClick={onMenuClose}>
                {t.translate("add_notes", "Ajouter des notes")}
              </MenuItem>
              <MenuItem onClick={onMenuClose}>
                {t.translate("move_to", "Déplacer vers")}
              </MenuItem>
              <MenuItem
                onClick={() => {
                  setDeleteIdx(idx);
                  setDeleteOpen(true);
                  onMenuClose();
                }}
                sx={{ color: "error.main" }}
              >
                <Typography color="error">
                  {t.translate("delete_item", "Supprimer l'article")}
                </Typography>
              </MenuItem>
            </Menu>
            <IconButton
              sx={{
                position: "absolute",
                bottom: 8,
                left: 8,
                bgcolor: theme.palette.background.paper,
                "&:hover": { bgcolor: theme.palette.action.hover },
              }}
              size="small"
            >
              <Tooltip
                title={t.translate("find_similar", "Trouvez des articles similaires")}
                arrow
                placement="top"
              >
                <span>
                  <ChatIcon color="primary" fontSize="small" />
                </span>
              </Tooltip>
            </IconButton>
          </>
        )}
      </Box>
      <CardContent sx={{ flex: 1 }}>
        {"invalid" in prod && prod.invalid ? (
          <>
            <Typography color="text.secondary" sx={{ mb: 1 }}>
              {prod.description}
            </Typography>
          </>
        ) : (
          <>
            <Typography
              variant="body2"
              fontWeight={600}
              sx={{ mb: 1 }}
              noWrap
            >
              {prod.name}
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mb: 1 }}
              noWrap
            >
              {t.translate("product_subtitle", "Nouveau USB charge Rechargeable rasoir électrique ensemble 3 en 1 tondeuse à cheveux...")}
            </Typography>
            <Typography fontWeight={700} sx={{ mb: 0.5 }}>
              $2.87 - $6.3
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 1 }}>
              {t.translate("min_order", "Min. ordre: 60 pièces")}
            </Typography>
            <Typography
              color="primary"
              fontWeight={600}
              sx={{ fontSize: 14, mb: 0.5 }}
            >
              {t.translate("verified", "Verified")} <span style={{ color: "#FF6600" }}>🧡🧡</span>
            </Typography>
            <Typography
              color="text.secondary"
              sx={{ fontSize: 13, mb: 1 }}
            >
              {t.translate("supplier_info", "12Yrs China Ningbo Dooda Electronic Technol...")}
            </Typography>
          </>
        )}
      </CardContent>
      <Box sx={{ px: 2, pb: 2, display: "flex", gap: 1 }}>
        {"invalid" in prod && prod.invalid ? (
          <Button
            variant="outlined"
            color="primary"
            fullWidth
            sx={{ borderRadius: 2 }}
            onClick={() => {
              setDeleteIdx(idx);
              setDeleteOpen(true);
            }}
          >
            {t.translate("delete_product", "Supprimer le produit")}
          </Button>
        ) : (
          <>
            <Button
              variant="outlined"
              color="primary"
              fullWidth
              sx={{ borderRadius: 2 }}
            >
              {t.translate("chat_now", "Discuter maintenant")}
            </Button>
            <Button
              variant="contained"
              color="primary"
              fullWidth
              sx={{ borderRadius: 2 }}
            >
              {t.translate("add_to_cart", "Ajouter au panier")}
            </Button>
          </>
        )}
      </Box>
    </Card>
  );
}