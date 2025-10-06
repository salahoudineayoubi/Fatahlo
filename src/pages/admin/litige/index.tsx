import React, { useState } from "react";
import {
  Box,
  Typography,
  Tabs,
  Tab,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
  TextField,
  CircularProgress,
  Alert,
} from "@mui/material";
import { useQuery, useLazyQuery, useMutation } from "@apollo/client";
import {
  CJ_DISPUTE_LIST,
  CJ_DISPUTE_PRODUCTS,
  CJ_DISPUTE_CONFIRM_INFO,
  CJ_DISPUTE_CREATE,
  CJ_DISPUTE_CANCEL,
} from "../../../api/apollo/endpoints/cj/products";
import LoadingScreen from "@components/loading_screen";
import EmptyState from "@components/empty_state";
import useTranslate from "@hooks/use_translate";

const TAB_LIST = [
  { key: "list", label: "Litiges" },
  { key: "create", label: "Créer un litige" },
  { key: "cancel", label: "Annuler un litige" },
];

export default function LitigePage() {
  const t = useTranslate();
  const [activeTab, setActiveTab] = useState("list");

  // Liste des litiges
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(20);
  const { data: disputeListData, loading: loadingList, error: errorList, refetch } = useQuery(CJ_DISPUTE_LIST, {
    variables: { pageNum: page + 1, pageSize: rowsPerPage },
    fetchPolicy: "network-only",
  });

  // Créer un litige
  const [orderId, setOrderId] = useState("");
  const [getProducts, { data: productsData, loading: loadingProducts, error: errorProducts }] = useLazyQuery(CJ_DISPUTE_PRODUCTS);
  const [getConfirmInfo, { data: confirmInfoData, loading: loadingConfirmInfo }] = useLazyQuery(CJ_DISPUTE_CONFIRM_INFO);
  const [createDispute, { loading: loadingCreate, error: errorCreate, data: createData }] = useMutation(CJ_DISPUTE_CREATE);

  // Annuler un litige
  const [disputeId, setDisputeId] = useState("");
  const [cancelDispute, { loading: loadingCancel, error: errorCancel, data: cancelData }] = useMutation(CJ_DISPUTE_CANCEL);

  // Handlers
  const handleSearchProducts = (e: React.FormEvent) => {
    e.preventDefault();
    if (orderId) getProducts({ variables: { orderId } });
  };

  const handleGetConfirmInfo = () => {
    if (orderId) {
      getConfirmInfo({ variables: { input: { orderId } } });
    }
  };

  const handleCreateDispute = () => {
    if (orderId) {
      createDispute({ variables: { input: { orderId } } }).then(() => refetch());
    }
  };

  const handleCancelDispute = (e: React.FormEvent) => {
    e.preventDefault();
    if (disputeId) {
      cancelDispute({ variables: { input: { disputeId } } }).then(() => refetch());
    }
  };

  // Table data
  const disputes = disputeListData?.cjDisputeList?.data?.list || [];
  const total = disputeListData?.cjDisputeList?.data?.total || 0;

  return (
    <Box sx={{ p: { xs: 2, sm: 4 }, width: "100%" }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 600 }}>
        Gestion des litiges CJ
      </Typography>
      <Tabs
        value={activeTab}
        onChange={(_, val) => setActiveTab(val)}
        variant="fullWidth"
        textColor="primary"
        indicatorColor="primary"
        sx={{
          mb: 3,
          borderBottom: "1px solid #eee",
          "& .MuiTab-root": { fontWeight: 500 },
        }}
      >
        {TAB_LIST.map((tab) => (
          <Tab key={tab.key} value={tab.key} label={tab.label} />
        ))}
      </Tabs>

      {/* Liste des litiges */}
      {activeTab === "list" && (
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" mb={2}>Liste des litiges</Typography>
          {loadingList && <CircularProgress />}
          {errorList && <Alert severity="error">{errorList.message}</Alert>}
          {disputes.length === 0 && !loadingList && <EmptyState title="Aucun litige trouvé" />}
          {disputes.length > 0 && (
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Status</TableCell>
                  <TableCell>Dispute ID</TableCell>
                  <TableCell>Raison</TableCell>
                  <TableCell>Montant remboursement</TableCell>
                  <TableCell>Montant remplacement</TableCell>
                  <TableCell>Final deal</TableCell>
                  <TableCell>Date création</TableCell>
                  <TableCell>Produits</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {disputes.map((d: any, idx: number) => (
                  <TableRow key={idx}>
                    <TableCell>{d.status}</TableCell>
                    <TableCell>{d.disputeId}</TableCell>
                    <TableCell>{d.disputeReason}</TableCell>
                    <TableCell>{d.refundAmount}</TableCell>
                    <TableCell>{d.replacementAmount}</TableCell>
                    <TableCell>{d.finalDeal}</TableCell>
                    <TableCell>{d.createDate}</TableCell>
                    <TableCell>
                      {Array.isArray(d.productInfoList)
                        ? d.productInfoList.map((p: any, i: number) => (
                            <div key={i}>{p.cjProductName} (x{p.quantity})</div>
                          ))
                        : "-"}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </Paper>
      )}

      {/* Créer un litige */}
      {activeTab === "create" && (
        <Paper sx={{ p: 3, maxWidth: 600 }}>
          <Typography variant="h6" mb={2}>Créer un litige</Typography>
          <form onSubmit={handleSearchProducts}>
            <TextField
              label="Order ID"
              value={orderId}
              onChange={e => setOrderId(e.target.value)}
              required
              fullWidth
              sx={{ mb: 2 }}
            />
            <Button type="submit" variant="contained" disabled={loadingProducts}>
              {loadingProducts ? <CircularProgress size={20} /> : "Voir produits litigieux"}
            </Button>
          </form>
          {errorProducts && <Alert severity="error" sx={{ mt: 2 }}>{errorProducts.message}</Alert>}
          {productsData?.cjDisputeProducts?.data?.productInfoList && (
            <Box sx={{ mt: 2 }}>
              <Typography variant="subtitle1">Produits litigieux :</Typography>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Nom</TableCell>
                    <TableCell>SKU</TableCell>
                    <TableCell>Quantité</TableCell>
                    <TableCell>Prix</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {productsData.cjDisputeProducts.data.productInfoList.map((prod: any, idx: number) => (
                    <TableRow key={idx}>
                      <TableCell>{prod.cjProductName}</TableCell>
                      <TableCell>{prod.sku}</TableCell>
                      <TableCell>{prod.quantity}</TableCell>
                      <TableCell>{prod.price}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <Button
                variant="outlined"
                sx={{ mt: 2 }}
                onClick={handleGetConfirmInfo}
                disabled={loadingConfirmInfo}
              >
                {loadingConfirmInfo ? <CircularProgress size={20} /> : "Voir détails litige"}
              </Button>
            </Box>
          )}
          {confirmInfoData?.cjDisputeConfirmInfo?.data && (
            <Box sx={{ mt: 2 }}>
              <Typography variant="subtitle1">Détails litige :</Typography>
              <pre style={{ fontSize: 13, background: "#f7f7f7", padding: 10, borderRadius: 4 }}>
                {JSON.stringify(confirmInfoData.cjDisputeConfirmInfo.data, null, 2)}
              </pre>
              <Button
                variant="contained"
                sx={{ mt: 2 }}
                onClick={handleCreateDispute}
                disabled={loadingCreate}
              >
                {loadingCreate ? <CircularProgress size={20} /> : "Créer le litige"}
              </Button>
              {createData?.cjDisputeCreate?.message && (
                <Alert severity="success" sx={{ mt: 2 }}>
                  {createData.cjDisputeCreate.message}
                </Alert>
              )}
              {errorCreate && <Alert severity="error" sx={{ mt: 2 }}>{errorCreate.message}</Alert>}
            </Box>
          )}
        </Paper>
      )}

      {/* Annuler un litige */}
      {activeTab === "cancel" && (
        <Paper sx={{ p: 3, maxWidth: 500 }}>
          <Typography variant="h6" mb={2}>Annuler un litige</Typography>
          <form onSubmit={handleCancelDispute}>
            <TextField
              label="Dispute ID"
              value={disputeId}
              onChange={e => setDisputeId(e.target.value)}
              required
              fullWidth
              sx={{ mb: 2 }}
            />
            <Button type="submit" variant="contained" disabled={loadingCancel}>
              {loadingCancel ? <CircularProgress size={20} /> : "Annuler le litige"}
            </Button>
          </form>
          {cancelData?.cjDisputeCancel?.message && (
            <Alert severity="success" sx={{ mt: 2 }}>
              {cancelData.cjDisputeCancel.message}
            </Alert>
          )}
          {errorCancel && <Alert severity="error" sx={{ mt: 2 }}>{errorCancel.message}</Alert>}
        </Paper>
      )}
    </Box>
  );
}