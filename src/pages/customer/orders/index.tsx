import React, { useState } from "react";
import {
  Box,
  Typography,
  useTheme,
  Tabs,
  Tab,
  useMediaQuery,
} from "@mui/material";
import useTranslate from "@hooks/use_translate";
import AllOrder from "./sub_components/all_order";
import ToConfirmOrder from "./sub_components/to_confirm";
import PendingPaymentOrder from "./sub_components/pending_payment";
import PendingShippingOrder from "./sub_components/pending_shipping";
import PendingDeliveryOrder from "./sub_components/pending_delivery";
import RefundOrder from "./sub_components/refund";
import CompletedOrder from "./sub_components/completed";
import ClosedOrder from "./sub_components/closed";

const TAB_LIST = [
  { key: "all_order", label: "Toutes les commandes" },
  { key: "to_confirm", label: "Commandes à confirmer" },
  { key: "pending_payment", label: "Paiements en attente" },
  { key: "pending_shipping", label: "Expéditions en attente" },
  { key: "pending_delivery", label: "Livraisons en attente" },
  { key: "refund", label: "Remboursements / Après-vente" },
  { key: "completed", label: "Commandes complétées" },
  { key: "closed", label: "Commandes clôturées" },
];

const CommandesPage = () => {
  const theme = useTheme();
  const t = useTranslate();
  const [activeTab, setActiveTab] = useState("all_order");

  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box
      sx={{
        p: { xs: 2, sm: 3 },
        width: "100%", 
      }}
    >
      <Typography
        variant="h4"
        sx={{
          mb: 3,
          color: theme.palette.text.primary,
          fontWeight: 600,
        }}
      >
        {t.translate("your_orders", "Vos commandes")}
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
          <Tab
            key={tab.key}
            value={tab.key}
            label={t.translate(tab.key, tab.label)}
          />
        ))}
      </Tabs>

      <Box sx={{ mt: 2 }}>
        {activeTab === "all_order" && <AllOrder />}
        {activeTab === "to_confirm" && <ToConfirmOrder />}
        {activeTab === "pending_payment" && <PendingPaymentOrder />}
        {activeTab === "pending_shipping" && <PendingShippingOrder />}
        {activeTab === "pending_delivery" && <PendingDeliveryOrder />}
        {activeTab === "refund" && <RefundOrder />}
        {activeTab === "completed" && <CompletedOrder />}
        {activeTab === "closed" && <ClosedOrder />}
      </Box>
    </Box>
  );
};
export default CommandesPage;
