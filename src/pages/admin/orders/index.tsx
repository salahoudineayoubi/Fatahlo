import React, { useState } from "react";
import {
  Box,
  Typography,
  useTheme,
  Tabs,
  Tab,
  useMediaQuery,
  Button,
  CircularProgress,
  Alert,
} from "@mui/material";
import { useMutation } from "@apollo/client";
import {
  CREATE_CJ_ORDER_V2,
  ADD_CJ_ORDER_TO_CART,
  ADD_CJ_ORDER_TO_CART_CONFIRM,
} from "../../../api/apollo/endpoints/cj/products";
import OrderCreateForm from "./create";
import GenerateParentOrderButton from "./save_generate_parent_order";
import OrderList from "./all";
import OrderDetails from "./details";

const TAB_LIST = [
  { key: "create", label: "Create Order" },
  { key: "list", label: "Orders List" },
  { key: "details", label: "Order Details" },
];

const CommandesPage = () => {
  const theme = useTheme();
  const [activeTab, setActiveTab] = useState("create");
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [cjOrderId, setCjOrderId] = useState<string | null>(null);
  const [shipmentOrderId, setShipmentOrderId] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [createCJOrder, { loading: creating }] = useMutation(CREATE_CJ_ORDER_V2, {
    onCompleted: (data) => {
      const orderId = data?.createCJOrderV2?.data?.orderId;
      const shipmentId = data?.createCJOrderV2?.data?.shipmentOrderId;
      setCjOrderId(orderId);
      setShipmentOrderId(shipmentId);
      setSuccessMsg("Commande CJ créée avec succès !");
      setErrorMsg(null);
    },
    onError: (err) => {
      setErrorMsg(err.message);
      setSuccessMsg(null);
    },
  });

  const [addToCart, { loading: adding }] = useMutation(ADD_CJ_ORDER_TO_CART, {
    onCompleted: () => {
      setSuccessMsg("Commande ajoutée au panier CJ !");
      setErrorMsg(null);
    },
    onError: (err) => {
      setErrorMsg(err.message);
      setSuccessMsg(null);
    },
  });

  const [confirmCart, { loading: confirming, data: confirmCartData }] = useMutation(ADD_CJ_ORDER_TO_CART_CONFIRM, {
    onCompleted: () => {
      setSuccessMsg("Panier CJ confirmé et envoyé !");
      setErrorMsg(null);
    },
    onError: (err) => {
      setErrorMsg(err.message);
      setSuccessMsg(null);
    },
  });

  const handleCreateOrder = (input: any) => {
    createCJOrder({ variables: { input } });
  };

  const handleAddToCart = () => {
    if (cjOrderId) {
      addToCart({ variables: { cjOrderIdList: [cjOrderId] } });
    }
  };

  const handleConfirmCart = () => {
    if (cjOrderId) {
      confirmCart({ variables: { cjOrderIdList: [cjOrderId] } });
    }
  };

  const shipmentIdFromConfirm =
    confirmCartData?.addCJOrderToCartConfirm?.data?.shipmentsId || shipmentOrderId;

  return (
    <Box sx={{ p: { xs: 2, sm: 3 }, width: "100%" }}>
      <Typography variant="h4" sx={{ mb: 3, color: theme.palette.text.primary, fontWeight: 600 }}>
        Orders Management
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

      <Box sx={{ mb: 2 }}>
        {successMsg && <Alert severity="success" sx={{ mb: 2 }}>{successMsg}</Alert>}
        {errorMsg && <Alert severity="error" sx={{ mb: 2 }}>{errorMsg}</Alert>}

        {activeTab === "create" && (
          <>
            <OrderCreateForm
              onSubmit={handleCreateOrder}
              loading={creating}
              error={errorMsg}
              successMsg={successMsg}
            />
            {cjOrderId && (
              <>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleAddToCart}
                  disabled={adding}
                  sx={{ mt: 2, mr: 2 }}
                >
                  {adding ? <CircularProgress size={24} /> : "Ajouter au panier CJ"}
                </Button>
                <Button
                  variant="contained"
                  color="secondary"
                  onClick={handleConfirmCart}
                  disabled={confirming}
                  sx={{ mt: 2, mr: 2 }}
                >
                  {confirming ? <CircularProgress size={24} /> : "Confirmer le panier CJ"}
                </Button>
                {shipmentIdFromConfirm && (
                  <GenerateParentOrderButton shipmentOrderId={shipmentIdFromConfirm} />
                )}
              </>
            )}
          </>
        )}

        {activeTab === "list" && (
          <OrderList />
        )}

        {activeTab === "details" && (
          <OrderDetails />
        )}
      </Box>
    </Box>
  );
};

export default CommandesPage;