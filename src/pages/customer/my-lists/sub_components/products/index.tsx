import React from "react";
import {
  Box,
  Typography,
  Button,
  useTheme,
} from "@mui/material";
import { products } from "@utils/fake";
import LoadingScreen from "@components/loading_screen";
import CreateListModal from "../../create";
import EmptyState from "@components/empty_state";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import CloseIcon from "@mui/icons-material/Close";
import IconButton from "@mui/material/IconButton";
import ProductCard from "./product_card";
import useTranslate from "@hooks/use_translate";

// Type pour les produits valides et invalides
type ValidProduct = typeof products[number];
type InvalidProduct = {
  id: string;
  name: string;
  images: never[];
  invalid: true;
  description: string;
};
type ProductItem = ValidProduct | InvalidProduct;

const fakeLists = [
  {
    name: "All",
    count: 3,
    products: products.slice(0, 3),
  },
  {
    name: "Ungrouped",
    count: 3,
    products: products.slice(0, 3),
  },
];

export default function ProductsList() {
  const theme = useTheme();
  const t = useTranslate();
  // Simule un produit invalide
const invalidProduct: InvalidProduct = {
  id: "invalid",
  name: "",
  images: [],
  invalid: true,
  description: t.translate(
    "invalid_product_desc",
    "Le produit que vous avez sauvegardé n'est plus disponible"
  ),
};
  // Cast pour le tableau de produits
  const productList: ProductItem[] = [...products.slice(0, 2), invalidProduct];

  // Menu state
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [menuIdx, setMenuIdx] = React.useState<number | null>(null);
  const open = Boolean(anchorEl);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, idx: number) => {
    setAnchorEl(event.currentTarget);
    setMenuIdx(idx);
  };
  const handleMenuClose = () => {
    setAnchorEl(null);
    setMenuIdx(null);
  };

  // Loading state pour l'API
  const [loading, setLoading] = React.useState(false);
  const [currentList, setCurrentList] = React.useState("All");
  const [lists, setLists] = React.useState(fakeLists);
  const [createOpen, setCreateOpen] = React.useState(false);

  // State pour le pop-up de suppression
  const [deleteOpen, setDeleteOpen] = React.useState(false);
  const [deleteIdx, setDeleteIdx] = React.useState<number | null>(null);

  // Simule le changement de liste avec loading
  const handleListClick = (listName: string) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setCurrentList(listName);
    }, 1000);
  };

  // Ajoute une nouvelle liste
  const handleCreateList = (name: string) => {
    setLists((prev) => [
      ...prev,
      { name, count: 0, products: [] }
    ]);
    setCurrentList(name);
  };

  // Logique d'affichage des produits selon la liste
  let displayedProducts: ProductItem[];
  let isCustomList = false;
  if (currentList === "All" || currentList === "Ungrouped") {
    displayedProducts = [...products.slice(0, 2), invalidProduct];
  } else {
    // Pour les listes créées, affiche un EmptyState
    displayedProducts = [];
    isCustomList = true;
  }

  return (
    <LoadingScreen loading={loading}>
      <Box sx={{ display: "flex", gap: 3 }}>
        {/* Sidebar */}
        <Box sx={{ minWidth: 180 }}>
          <Typography sx={{ fontWeight: 700, mb: 2 }}>
            {t.translate("my_list", "Ma liste")}
          </Typography>
          <Typography
            sx={{
              color: "primary.main",
              fontWeight: 500,
              mb: 2,
              cursor: "pointer",
              fontSize: 15,
            }}
            onClick={() => setCreateOpen(true)}
          >
            {t.translate("create_list", "Créer une liste")}
          </Typography>
          {lists.map((list) => (
            <Box
              key={list.name}
              sx={{
                mb: 1.5,
                px: 2,
                py: 1,
                borderRadius: 2,
                bgcolor: currentList === list.name ? "grey.100" : "transparent",
                fontWeight: currentList === list.name ? 700 : 500,
                cursor: "pointer",
                fontSize: 15,
              }}
              onClick={() => handleListClick(list.name)}
            >
              {t.translate(list.name.toLowerCase(), list.name)}
              <span style={{ color: "#888", marginLeft: 8 }}>
                {list.count} {t.translate("items", "articles")}
              </span>
            </Box>
          ))}
        </Box>
        <Box sx={{ flex: 1, display: "flex", gap: 2 }}>
          {isCustomList ? (
            <EmptyState
              title={t.translate("empty_list_title", "Cette liste est vide")}
              description={t.translate("empty_list_desc", "Ajoutez des produits à cette liste pour les retrouver facilement plus tard.")}
            />
          ) : displayedProducts.length === 0 ? (
            <Box sx={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Typography color="text.secondary">
                {t.translate("empty_list_now", "Cette liste est vide pour l'instant.")}
              </Typography>
            </Box>
          ) : (
            displayedProducts.map((prod, idx) => (
              <ProductCard
                key={prod.id || idx}
                prod={prod}
                idx={idx}
                theme={theme}
                onMenuOpen={handleMenuOpen}
                onMenuClose={handleMenuClose}
                anchorEl={anchorEl}
                open={open && menuIdx === idx}
                setDeleteIdx={setDeleteIdx}
                setDeleteOpen={setDeleteOpen}
              />
            ))
          )}
        </Box>
      </Box>
      <CreateListModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onCreate={handleCreateList}
      />
      <Dialog open={deleteOpen} onClose={() => setDeleteOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ pb: 0, fontWeight: 700 }}>
          {t.translate("delete_product_title", "Supprimer le produit?")}
          <IconButton
            aria-label="close"
            onClick={() => setDeleteOpen(false)}
            sx={{ position: "absolute", right: 12, top: 12 }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <Typography>
            {t.translate("delete_product_confirm", "Êtes-vous sûr de supprimer le produit?")}
          </Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent: "center", pb: 2 }}>
          <Button
            variant="outlined"
            onClick={() => setDeleteOpen(false)}
            sx={{ borderRadius: 999, px: 4 }}
          >
            {t.translate("cancel", "Annuler")}
          </Button>
          <Button
            variant="contained"
            color="error"
            onClick={() => {
              setDeleteOpen(false);
            }}
            sx={{ borderRadius: 999, px: 4 }}
          >
            {t.translate("delete", "Supprimer")}
          </Button>
        </DialogActions>
      </Dialog>
    </LoadingScreen>
  );
}
