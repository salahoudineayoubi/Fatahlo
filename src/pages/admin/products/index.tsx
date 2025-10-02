import React from "react";
import { Box, Button, Typography, useTheme } from "@mui/material";
import AddIcon from '@mui/icons-material/Add';
import DownloadIcon from '@mui/icons-material/Download';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { Link } from "react-router-dom";
import { useQuery, useMutation } from "@apollo/client";
import { GET_PRODUCTS, DELETE_PRODUCT } from "../../../api/apollo/endpoints/products";

export default function ProductsPage() {
  const theme = useTheme();
  const { data, loading, error } = useQuery(GET_PRODUCTS);
  const [deleteProduct, { loading: deleting }] = useMutation(DELETE_PRODUCT, {
    refetchQueries: [{ query: GET_PRODUCTS }],
  });

  const handleDelete = async (id: string) => {
    if (window.confirm("Supprimer ce produit ?")) {
      await deleteProduct({ variables: { id } });
    }
  };

  return (
    <Box sx={{ p: { xs: 2, sm: 6 } }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <Box>
          <Typography variant="h5" fontWeight={700} mb={1} color="text.primary">Ajouter vos produits</Typography>
          <Typography mb={3} color="text.secondary">
            Commencez par ajouter à votre boutique les produits que vos clients vont adorer.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              component={Link}
              to="/admin/products/new_product"
              variant="contained"
              color="primary"
              startIcon={<AddIcon />}
              sx={{ boxShadow: 0 }}
            >
              Ajouter un produit
            </Button>
            <Button
              variant="outlined"
              color="primary"
              startIcon={<DownloadIcon />}
            >
              Importer
            </Button>
          </Box>
        </Box>
        <Box sx={{ width: { xs: '100%', sm: 220 }, mt: { xs: 4, sm: 0 }, display: 'flex', justifyContent: { xs: 'center', sm: 'flex-end' }, bgcolor: 'background.paper', borderRadius: 2, p: 2, minHeight: 120 }}>
          {/* Placez ici votre image SVG si besoin, en respectant le thème */}
        </Box>
      </Box>
      {/* Liste des produits existants */}
      <Box mt={6}>
        <Typography variant="h6" fontWeight={600} mb={2}>
          Produits existants
        </Typography>
        {loading && <Typography>Chargement...</Typography>}
        {error && <Typography color="error">{error.message}</Typography>}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {data?.products?.length === 0 && (
            <Typography color="text.secondary">Aucun produit pour le moment.</Typography>
          )}
          {data?.products?.map((prod: any) => (
            <Box
              key={prod._id}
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
                {prod.images && prod.images.length > 0 ? (
                  <img
                    src={prod.images[0]}
                    alt={prod.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    loading="lazy"
                  />
                ) : (
                  <Box sx={{ width: "100%", height: "100%", bgcolor: "#eee" }} />
                )}
              </Box>
              <Box sx={{ flex: 1 }}>
                <Typography fontWeight={600}>{prod.title}</Typography>
                <Typography variant="body2" color="text.secondary" noWrap>
                  {prod.category}
                </Typography>
                <Typography variant="body2" color="text.secondary" noWrap>
                  {prod.price ? `${prod.price} €` : "—"}
                </Typography>
              </Box>
              <Box sx={{ display: "flex", gap: 1 }}>
                <Button
                  component={Link}
                  to={`/admin/products/update?id=${prod._id}`} // <-- redirige vers la page update
                  variant="outlined"
                  color="primary"
                  size="small"
                  startIcon={<EditIcon />}
                  sx={{ minWidth: 0, px: 1.5 }}
                >
                  Modifier
                </Button>
                <Button
                  variant="outlined"
                  color="error"
                  size="small"
                  startIcon={<DeleteIcon />}
                  sx={{ minWidth: 0, px: 1.5 }}
                  onClick={() => handleDelete(prod._id)}
                  disabled={deleting}
                >
                  Supprimer
                </Button>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
