import React, { useState } from "react";
import {
  Box,
  Typography,
  Button,
  useTheme,
  Paper,
  CircularProgress,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar
} from "@mui/material";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { useMutation, useQuery } from "@apollo/client";
import { ADD_CJ_PRODUCT_TO_MY_PRODUCTS, GET_CJ_PRODUCTS } from "../../../../api/apollo/endpoints/cj/products";
import { useNavigate } from "react-router-dom"; // ✅ pour rediriger vers /admin/sourcing/create

export default function AddProductPage() {
  const theme = useTheme();
  const navigate = useNavigate(); // ✅ hook de navigation
  const [cjImporting, setCjImporting] = useState(false);
  const [cjImported, setCjImported] = useState<string | null>(null);
  const [cjError, setCjError] = useState<string | null>(null);
  const [cjSearch, setCjSearch] = useState("");
  const [cjPage, setCjPage] = useState(1);
  const [addCJProduct] = useMutation(ADD_CJ_PRODUCT_TO_MY_PRODUCTS);

  // Récupération des produits CJ
  const { data: cjData, loading: cjLoading, refetch: refetchCJ } = useQuery(GET_CJ_PRODUCTS, {
    variables: { pageNum: cjPage, pageSize: 10, productName: cjSearch || undefined },
    fetchPolicy: "network-only",
  });

  // Import produit CJ
  const handleCJImport = async (productId: string) => {
    setCjImporting(true);
    setCjError(null);
    setCjImported(null);
    try {
      const { data } = await addCJProduct({ variables: { productId } });
      if (data?.addCJProductToMyProducts?.success) {
        setCjImported(productId);
      } else {
        setCjError(data?.addCJProductToMyProducts?.message || "Erreur lors de l'import");
      }
    } catch (e: any) {
      setCjError(e.message);
    }
    setCjImporting(false);
  };

  return (
    <Box sx={{ p: { xs: 2, sm: 6 }, maxWidth: 1100, mx: "auto" }}>
      {/* En-tête informative */}
      <Box
        sx={{
          bgcolor: theme.palette.background.paper,
          color: theme.palette.text.primary,
          p: 1,
          borderRadius: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 3,
          border: "1px solid",
          borderColor: theme.palette.divider,
        }}
      >
        <Box display="flex" alignItems="center" gap={1}>
          <InfoOutlinedIcon fontSize="small" />
          <Typography fontSize={15}>
            Importez vos produits CJ Dropshipping dans votre boutique
          </Typography>
        </Box>
      </Box>

      {/* Section import produit CJ */}
      <Paper sx={{ p: 2, mb: 3, bgcolor: theme.palette.background.paper }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="subtitle1" fontWeight={600}>
            Catalogue CJ Dropshipping
          </Typography>

          {/* ✅ Bouton Sourcing */}
          <Button
            variant="contained"
            color="primary"
            onClick={() => navigate("/admin/sourcing/create")}
          >
            + Créer un sourcing
          </Button>
        </Box>

        {/* Barre de recherche */}
        <Box display="flex" gap={2} alignItems="center" mb={2}>
          <TextField
            label="Recherche produit CJ"
            size="small"
            value={cjSearch}
            onChange={(e) => setCjSearch(e.target.value)}
            sx={{ width: 260 }}
          />
          <Button
            variant="outlined"
            onClick={() =>
              refetchCJ({ pageNum: 1, pageSize: 10, productName: cjSearch || undefined })
            }
            disabled={cjLoading}
          >
            Rechercher
          </Button>
        </Box>

        {/* Tableau des produits */}
        <TableContainer component={Paper} sx={{ maxHeight: 350 }}>
          <Table size="small" stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell>Image</TableCell>
                <TableCell>Nom</TableCell>
                <TableCell>Prix</TableCell>
                <TableCell>Fournisseur</TableCell>
                <TableCell>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {cjLoading ? (
                <TableRow>
                  <TableCell colSpan={5} align="center">
                    <CircularProgress size={22} />
                  </TableCell>
                </TableRow>
              ) : cjData?.cjProducts?.list?.length > 0 ? (
                cjData.cjProducts.list.map((prod: any) => (
                  <TableRow key={prod.pid}>
                    <TableCell>
                      <Avatar
                        variant="rounded"
                        src={prod.productImage}
                        alt={prod.productName}
                        sx={{ width: 48, height: 48 }}
                      />
                    </TableCell>
                    <TableCell>
                      <Typography fontWeight={500}>
                        {prod.productNameEn || prod.productName}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography>{prod.sellPrice} $</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography>{prod.supplierName}</Typography>
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="contained"
                        color="secondary"
                        size="small"
                        disabled={cjImporting}
                        onClick={() => handleCJImport(prod.pid)}
                      >
                        {cjImporting && cjImported !== prod.pid ? (
                          <CircularProgress size={16} color="inherit" />
                        ) : (
                          "Importer"
                        )}
                      </Button>
                      {cjImported === prod.pid && (
                        <Typography color="success.main" fontSize={13}>
                          Importé !
                        </Typography>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} align="center">
                    Aucun produit trouvé.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        {cjError && (
          <Typography color="error" mt={2}>
            {cjError}
          </Typography>
        )}
      </Paper>
    </Box>
  );
}
