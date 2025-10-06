import React from "react";
import { Box, Typography, Paper, CircularProgress } from "@mui/material";
import { useQuery } from "@apollo/client";
import { GET_CJ_PRODUCT_INVENTORY_BY_PID } from "../../../api/apollo/endpoints/cj/products";
import { useShop } from "@contexts/page_contexts/shop_context/";
import EmptyState from "@components/empty_state";

const StockPage: React.FC = () => {
  const { products } = useShop();

  return (
    <Box sx={{ bgcolor: "background.default", minHeight: "100vh", p: { xs: 2, md: 4 } }}>
      <Typography variant="h6" fontWeight={700} sx={{ mb: 3, display: 'flex', alignItems: 'center' }}>
        <span style={{ marginRight: 8 }}>🏠</span> Stock
      </Typography>
      {products && products.length > 0 ? (
        products.map((prod: any) => (
          <ProductInventory key={prod.productId} product={prod} />
        ))
      ) : (
        <EmptyState
          title="Suivez votre stock"
          description="Lorsque vous activez le suivi des stocks pour vos produits, vous pouvez consulter et ajuster leurs quantités en stock ici."
        />
      )}
    </Box>
  );
};

// Affiche tout l'inventaire d'un produit (par entrepôt et par variante)
const ProductInventory = ({ product }: { product: any }) => {
  const pid = product.productId || product.pid;
  const { data, loading, error } = useQuery(GET_CJ_PRODUCT_INVENTORY_BY_PID, {
    variables: { pid },
    skip: !pid,
  });

  if (loading) {
    return (
      <Paper sx={{ p: 3, mb: 2 }}>
        <Typography fontWeight={600}>{product.nameEn || product.productNameEn || product.productName}</Typography>
        <CircularProgress size={20} />
      </Paper>
    );
  }

  if (error) {
    return (
      <Paper sx={{ p: 3, mb: 2 }}>
        <Typography fontWeight={600}>{product.nameEn || product.productNameEn || product.productName}</Typography>
        <Typography color="error">Erreur stock</Typography>
      </Paper>
    );
  }

  const inventories = data?.cjProductInventoryByPid?.data?.inventories || [];
  const variantInventories = data?.cjProductInventoryByPid?.data?.variantInventories || [];

  return (
    <Paper sx={{ p: 3, mb: 3 }}>
      <Typography fontWeight={600} mb={1}>
        {product.nameEn || product.productNameEn || product.productName}
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={2}>
        SKU: {product.sku || product.productSku}
      </Typography>

      {/* Stocks globaux par entrepôt */}
      <Typography fontWeight={500} mb={1}>Stocks par entrepôt :</Typography>
      {inventories.length > 0 ? (
        <Box sx={{ mb: 2 }}>
          {inventories.map((inv: any, idx: number) => (
            <Box key={idx} sx={{ mb: 1, pl: 1 }}>
              <Typography>
                <b>{inv.areaEn || inv.countryNameEn || inv.countryCode}</b> : 
                Total: {inv.totalInventoryNum ?? "?"} | 
                CJ: {inv.cjInventoryNum ?? "?"} | 
                Usine: {inv.factoryInventoryNum ?? "?"}
              </Typography>
            </Box>
          ))}
        </Box>
      ) : (
        <Typography color="text.secondary" mb={2}>Aucun stock global trouvé.</Typography>
      )}

      {/* Stocks par variante */}
      <Typography fontWeight={500} mb={1}>Stocks par variante :</Typography>
      {variantInventories.length > 0 ? (
        <Box>
          {variantInventories.map((v: any, idx: number) => (
            <Box key={v.vid || idx} sx={{ mb: 2, pl: 1 }}>
              <Typography fontWeight={500}>Variante VID: {v.vid}</Typography>
              {v.inventory ? (
                <Box sx={{ pl: 1 }}>
                  <Typography>
                    Pays: {v.inventory.countryCode} | 
                    Total: {v.inventory.totalInventory ?? "?"} | 
                    CJ: {v.inventory.cjInventory ?? "?"} | 
                    Usine: {v.inventory.factoryInventory ?? "?"} | 
                    Entrepôt vérifié: {v.inventory.verifiedWarehouse ? "Oui" : "Non"}
                  </Typography>
                </Box>
              ) : (
                <Typography color="text.secondary" fontSize={14}>Aucun stock pour cette variante.</Typography>
              )}
            </Box>
          ))}
        </Box>
      ) : (
        <Typography color="text.secondary">Aucune variante trouvée.</Typography>
      )}
    </Paper>
  );
};

export default StockPage;