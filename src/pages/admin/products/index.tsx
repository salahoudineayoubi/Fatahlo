import React from "react";
import { Box, Button, Typography, useTheme } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DownloadIcon from "@mui/icons-material/Download";
import DeleteIcon from "@mui/icons-material/Delete";
import { useQuery } from "@apollo/client";
import { GET_CJ_MY_PRODUCTS } from "../../../api/apollo/endpoints/cj/products";
import { useNavigate } from "react-router-dom"; // ✅ pour redirection sourcing

export default function ProductsPage() {
  const theme = useTheme();
  const navigate = useNavigate();

  // Récupération des produits CJ importés
  const { data, loading, error } = useQuery(GET_CJ_MY_PRODUCTS, {
    variables: { pageNumber: 1, pageSize: 20 },
    fetchPolicy: "network-only",
  });

  return (
    <Box sx={{ p: { xs: 2, sm: 6 } }}>
      {/* En-tête avec actions */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
        }}
      >
        <Box>
          <Typography variant="h5" fontWeight={700} mb={1} color="text.primary">
            Importer des produits CJ
          </Typography>
          <Typography mb={3} color="text.secondary">
            Importez des produits du catalogue CJ Dropshipping dans votre boutique.
          </Typography>

          {/* ✅ Boutons d’action */}
          <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
            {/* Bouton existant */}
            <Button
              href="/admin/products/new_product"
              variant="contained"
              color="primary"
              startIcon={<AddIcon />}
              sx={{ boxShadow: 0 }}
            >
              Importer un produit CJ
            </Button>

            {/* ✅ Nouveau bouton "Créer un sourcing" */}
            <Button
              variant="outlined"
              color="secondary"
              startIcon={<AddIcon />}
              sx={{ boxShadow: 0 }}
              onClick={() => navigate("/admin/sourcing/create")}
            >
              Créer un sourcing
            </Button>
          </Box>
        </Box>

        {/* Espace image ou illustration */}
        <Box
          sx={{
            width: { xs: "100%", sm: 220 },
            mt: { xs: 4, sm: 0 },
            display: "flex",
            justifyContent: { xs: "center", sm: "flex-end" },
            bgcolor: "background.paper",
            borderRadius: 2,
            p: 2,
            minHeight: 120,
          }}
        >
          {/* Placeholder illustration si besoin */}
        </Box>
      </Box>

      {/* Liste des produits CJ importés */}
      <Box mt={6}>
        <Typography variant="h6" fontWeight={600} mb={2}>
          Produits CJ importés
        </Typography>

        {loading && <Typography>Chargement...</Typography>}
        {error && <Typography color="error">{error.message}</Typography>}

        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {data?.cjMyProducts?.content?.length === 0 && (
            <Typography color="text.secondary">
              Aucun produit CJ importé pour le moment.
            </Typography>
          )}

          {data?.cjMyProducts?.content?.map((prod: any) => (
            <Box
              key={prod.productId}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                p: 1.5,
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 2,
                bgcolor: "background.default",
              }}
            >
              <Box
                sx={{
                  width: 56,
                  height: 56,
                  borderRadius: 1,
                  overflow: "hidden",
                  bgcolor: "#fafafa",
                  flexShrink: 0,
                  border: "1px solid #eee",
                }}
              >
                {prod.bigImage ? (
                  <img
                    src={prod.bigImage}
                    alt={prod.nameEn}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    loading="lazy"
                  />
                ) : (
                  <Box sx={{ width: "100%", height: "100%", bgcolor: "#eee" }} />
                )}
              </Box>

              <Box sx={{ flex: 1 }}>
                <Typography fontWeight={600}>{prod.nameEn}</Typography>
                <Typography variant="body2" color="text.secondary" noWrap>
                  {prod.sku}
                </Typography>
                <Typography variant="body2" color="text.secondary" noWrap>
                  {prod.sellPrice ? `${prod.sellPrice} $` : "—"}
                </Typography>
              </Box>

              {/* Zone actions (future suppression, etc.) */}
              {/* <Box sx={{ display: "flex", gap: 1 }}>
                <Button
                  variant="outlined"
                  color="error"
                  size="small"
                  startIcon={<DeleteIcon />}
                  sx={{ minWidth: 0, px: 1.5 }}
                >
                  Supprimer
                </Button>
              </Box> */}
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
