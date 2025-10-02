import React from "react";
import { Box, Typography, Button, Paper, Table, TableHead, TableRow, TableCell, TableBody, IconButton } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import FilterListIcon from "@mui/icons-material/FilterList";
import SyncIcon from "@mui/icons-material/Sync";
import { useTheme } from "@mui/material";
import useTranslate from "@hooks/use_translate";
import { Link } from "react-router-dom"; 
import { useShop } from "@contexts/page_contexts/shop_context"

const collections = [
  {
    id: 1,
    title: "Home page",
    products: 0,
    conditions: "",
    link: "/admin/collections/home-page"
  },
];
export default function CollectionPage() {
  const t = useTranslate();
  const theme = useTheme();
  const { collections } = useShop(); 
  return (
    <Box sx={{ bgcolor: theme.palette.background.default, minHeight: "100vh", p: { xs: 2, md: 4 } }}>
      <Paper sx={{ p: 2, mb: 3, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Typography variant="h6" fontWeight={700}>
          🏷️ {t.translate("collections", "Collections")}
        </Typography>
        <Button
          component={Link}
          to="/admin/collections/new"
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          sx={{ borderRadius: 2, textTransform: "none" }}
        >
          {t.translate("add_collection", "Ajouter une collection")}
        </Button>
      </Paper>

      <Paper sx={{ p: 0 }}>
        <Box sx={{ display: "flex", alignItems: "center", p: 2, pb: 0 }}>
          <Button size="small" variant="outlined" sx={{ mr: 1, borderRadius: 2 }}>
            {t.translate("all", "Toutes")}
          </Button>
          <IconButton>
            <AddIcon />
          </IconButton>
          <Box sx={{ flexGrow: 1 }} />
          <IconButton>
            <SearchIcon />
          </IconButton>
          <IconButton>
            <FilterListIcon />
          </IconButton>
          <IconButton>
            <SyncIcon />
          </IconButton>
        </Box>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell padding="checkbox"></TableCell>
              <TableCell>{t.translate("title", "Titre")}</TableCell>
              <TableCell>{t.translate("products", "Produits")}</TableCell>
              <TableCell>{t.translate("product_conditions", "Conditions de produit")}</TableCell>
            </TableRow>
          </TableHead>
         <TableBody>
  {collections.map((col) => (
    <TableRow key={col.id} hover>
      <TableCell padding="checkbox">
        <input type="checkbox" />
      </TableCell>
      <TableCell>
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <Box sx={{
            width: 28, height: 28, bgcolor: theme.palette.grey[200], borderRadius: 1, display: "flex", alignItems: "center", justifyContent: "center", mr: 1
          }}>
            <img src="/icons/collection.svg" alt="" width={18} height={18} />
          </Box>
          <Typography
            component={Link}
            to={`/admin/collections/${col.id}`} // Utilise l'id pour le lien
            sx={{
              color: "primary.main",
              textDecoration: "none",
              fontWeight: 500,
              "&:hover": { textDecoration: "underline" }
            }}
          >
            {col.name} {/* Utilise name au lieu de title */}
          </Typography>
        </Box>
      </TableCell>
      <TableCell>{col.productIds.length}</TableCell> {/* Nombre de produits */}
      <TableCell>-</TableCell> {/* Pas de conditions, donc "-" */}
    </TableRow>
  ))}
</TableBody>
        </Table>
      </Paper>
    </Box>
  );
}