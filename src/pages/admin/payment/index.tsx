import React, { useState } from "react";
import { Box, Typography, Tabs, Tab, useTheme, useMediaQuery } from "@mui/material";
import useTranslate from "@hooks/use_translate";
import CartesEtComptes from "./sub_components/Cartes_et__comptes";
import PaymentTab from "./sub_components/paiement";
import RefundPendingTab from "./sub_components/refund";


const TAB_LIST = [
  { key: "payment", label: "Paiement" },
  { key: "refund_pending", label: "Remboursement en cours" },
];

export default function PaymentPage() {
  const theme = useTheme();
  const t = useTranslate();
  const [activeTab, setActiveTab] = useState("transactions");
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box sx={{ p: { xs: 2, sm: 3 }, width: "100%" }}>
      <Typography
        variant="h4"
        sx={{
          mb: 3,
          color: theme.palette.text.primary,
          fontWeight: 600,
        }}
      >
        {t.translate("payment_management", "Gestion de paiement")}
      </Typography>
      <CartesEtComptes />
      <Box sx={{ mt: { xs: 4, sm: 6 } }}>
        <Typography
          variant="h5"
          sx={{
            mb: 2,
            color: theme.palette.text.primary,
            fontWeight: 600,
          }}
        >
          {t.translate("transactions_title", "Transactions")}
        </Typography>
        <Box sx={{ mb: { xs: 2, sm: 4 } }}>
          <Tabs
            value={activeTab}
            onChange={(_, val) => setActiveTab(val)}
            variant={isMobile ? "scrollable" : "fullWidth"}
            scrollButtons={isMobile ? "auto" : false}
            textColor="primary"
            indicatorColor="primary"
            sx={{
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
        </Box>
        <Box sx={{ mt: 2 }}>
          {activeTab === "payment" && <PaymentTab />}
          {activeTab === "refund_pending" && <RefundPendingTab />}
        </Box>
      </Box>
      {/* <PaymentSummary /> */}
    </Box>
  );
}
