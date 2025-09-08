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
import SuppliersList from "./sub_components/suppliers";
import ProductsList from "./sub_components/products";
import  RecommendedForYou from "./sub_components/product_recommended";

const TAB_LIST = [
  { key: "products", label: "Produits" },
  { key: "suppliers", label: "Fournisseurs" },
];

const MyListsPage = () => {
  const theme = useTheme();
  const t = useTranslate();
  const [activeTab, setActiveTab] = useState("products");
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
        {t.translate("my_lists", "Mes listes")}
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
        {activeTab === "products" && (
          <ProductsList />
        )}
        {activeTab === "suppliers" && <SuppliersList />}
      </Box>
      <RecommendedForYou />
    </Box>
  );
};

export default MyListsPage;