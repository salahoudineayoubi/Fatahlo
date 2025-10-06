import React, { useState } from "react";
import {
  Box,
  Typography,
  Tabs,
  Tab,
  TextField,
  Button,
  Alert,
  CircularProgress,
  useTheme,
  useMediaQuery,
  Paper,
} from "@mui/material";
import { useQuery, useMutation } from "@apollo/client";
import {
  GET_CJ_BALANCE,
  CJ_PAY_BALANCE,
  CJ_PAY_BALANCE_V2,
} from "../../../api/apollo/endpoints/cj/products";

const TAB_LIST = [
  { key: "balance", label: "Solde CJ" },
  { key: "pay", label: "Paiement commande" },
];

export default function PaymentPage() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [activeTab, setActiveTab] = useState("balance");

  // Pour paiement v1
  const [orderId, setOrderId] = useState("");
  const [payMsg, setPayMsg] = useState<string | null>(null);
  const [payError, setPayError] = useState<string | null>(null);

  // Pour paiement v2
  const [shipmentOrderId, setShipmentOrderId] = useState("");
  const [payId, setPayId] = useState("");
  const [payMsgV2, setPayMsgV2] = useState<string | null>(null);
  const [payErrorV2, setPayErrorV2] = useState<string | null>(null);

  // Solde
  const { data, loading, error, refetch } = useQuery(GET_CJ_BALANCE, {
    fetchPolicy: "network-only",
  });

  // Paiement v1
  const [payBalance, { loading: paying }] = useMutation(CJ_PAY_BALANCE, {
    onCompleted: (res) => {
      setPayMsg(res?.cjPayBalance?.message || "Paiement effectué !");
      setPayError(null);
      refetch();
    },
    onError: (err) => {
      setPayError(err.message);
      setPayMsg(null);
    },
  });

  // Paiement v2
  const [payBalanceV2, { loading: payingV2 }] = useMutation(CJ_PAY_BALANCE_V2, {
    onCompleted: (res) => {
      setPayMsgV2(res?.cjPayBalanceV2?.message || "Paiement effectué !");
      setPayErrorV2(null);
      refetch();
    },
    onError: (err) => {
      setPayErrorV2(err.message);
      setPayMsgV2(null);
    },
  });

  // Handlers
  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setPayMsg(null);
    setPayError(null);
    if (orderId) payBalance({ variables: { orderId } });
  };

  const handlePayV2 = (e: React.FormEvent) => {
    e.preventDefault();
    setPayMsgV2(null);
    setPayErrorV2(null);
    if (shipmentOrderId && payId) payBalanceV2({ variables: { shipmentOrderId, payId } });
  };

  return (
    <Box sx={{ p: { xs: 2, sm: 3 }, width: "100%" }}>
      <Typography variant="h4" sx={{ mb: 3, color: theme.palette.text.primary, fontWeight: 600 }}>
        Gestion Paiement CJ
      </Typography>
      <Tabs
        value={activeTab}
        onChange={(_, val) => setActiveTab(val)}
        variant={isMobile ? "scrollable" : "fullWidth"}
        scrollButtons={isMobile ? "auto" : false}
        textColor="primary"
        indicatorColor="primary"
        sx={{
          mb: 3,
          borderBottom: `1px solid ${theme.palette.divider}`,
          "& .MuiTab-root": {
            minHeight: 50,
            textTransform: "none",
            fontWeight: 500,
            fontSize: { xs: "0.8rem", sm: "0.9rem", md: "1rem" },
            "&.Mui-selected": {
              color: theme.palette.primary.main,
              fontWeight: 600,
            },
          },
        }}
      >
        {TAB_LIST.map((tab) => (
          <Tab key={tab.key} value={tab.key} label={tab.label} />
        ))}
      </Tabs>

      {/* Tab Solde */}
      {activeTab === "balance" && (
        <Paper sx={{ p: 3, maxWidth: 400 }}>
          <Typography variant="h6" mb={2}>Solde CJ</Typography>
          {loading && <CircularProgress />}
          {error && <Alert severity="error">{error.message}</Alert>}
          {data?.cjGetBalance?.data && (
            <Box>
              <Typography>Solde disponible : <b>{data.cjGetBalance.data.amount} $</b></Typography>
              <Typography>Non retirable : {data.cjGetBalance.data.noWithdrawalAmount} $</Typography>
              <Typography>Gelé : {data.cjGetBalance.data.freezeAmount} $</Typography>
            </Box>
          )}
        </Paper>
      )}

      {/* Tab Paiement commande */}
      {activeTab === "pay" && (
        <Box>
          <Paper sx={{ p: 3, mb: 3, maxWidth: 500 }}>
            <Typography variant="h6" mb={2}>Payer une commande (v1)</Typography>
            <form onSubmit={handlePay}>
              <TextField
                label="Order ID"
                value={orderId}
                onChange={e => setOrderId(e.target.value)}
                required
                fullWidth
                sx={{ mb: 2 }}
              />
              <Button type="submit" variant="contained" disabled={paying}>
                {paying ? <CircularProgress size={20} /> : "Payer"}
              </Button>
            </form>
            {payMsg && <Alert severity="success" sx={{ mt: 2 }}>{payMsg}</Alert>}
            {payError && <Alert severity="error" sx={{ mt: 2 }}>{payError}</Alert>}
          </Paper>
          <Paper sx={{ p: 3, maxWidth: 500 }}>
            <Typography variant="h6" mb={2}>Payer une commande (v2)</Typography>
            <form onSubmit={handlePayV2}>
              <TextField
                label="Shipment Order ID"
                value={shipmentOrderId}
                onChange={e => setShipmentOrderId(e.target.value)}
                required
                fullWidth
                sx={{ mb: 2 }}
              />
              <TextField
                label="Pay ID"
                value={payId}
                onChange={e => setPayId(e.target.value)}
                required
                fullWidth
                sx={{ mb: 2 }}
              />
              <Button type="submit" variant="contained" disabled={payingV2}>
                {payingV2 ? <CircularProgress size={20} /> : "Payer"}
              </Button>
            </form>
            {payMsgV2 && <Alert severity="success" sx={{ mt: 2 }}>{payMsgV2}</Alert>}
            {payErrorV2 && <Alert severity="error" sx={{ mt: 2 }}>{payErrorV2}</Alert>}
          </Paper>
        </Box>
      )}
    </Box>
  );
}