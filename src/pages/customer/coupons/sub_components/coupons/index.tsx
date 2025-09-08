import React, { useState } from "react";
import { Box, Typography, useTheme } from "@mui/material";
import Button from "@components/button";
import LoadingScreen from "@components/loading_screen";
import EmptyState from "@components/empty_state";
import useTranslate from "@hooks/use_translate";

const FILTERS = [
  { key: "available", label: "Disponible" },
  { key: "used", label: "Utilisé" },
  { key: "expired", label: "Expiré" },
];

export default function CouponList() {
  const t = useTranslate();
  const theme = useTheme();
  const [activeFilter, setActiveFilter] = useState("available");
  const [loading, setLoading] = useState(false);

  // Simule l'appel API et l'état vide
  const [coupons, setCoupons] = useState<any[]>([]);

  const handleFilterClick = (key: string) => {
    setLoading(true);
    setActiveFilter(key);
    setTimeout(() => {
      setCoupons([]); 
      setLoading(false);
    }, 700);
  };

  const btnBg = theme.palette.mode === "dark" ? theme.palette.background.paper : "grey.100";
  const btnBorder = theme.palette.mode === "dark" ? `1.5px solid ${theme.palette.grey[800]}` : `1.5px solid ${theme.palette.grey[400]}`;
  const btnColor = theme.palette.mode === "dark" ? theme.palette.text.primary : "grey.600";
  const btnHoverBg = theme.palette.mode === "dark" ? theme.palette.grey[900] : "grey.200";

  return (
    <LoadingScreen loading={loading}>
      <Box sx={{ display: "flex", gap: 2, mb: 4 }}>
        {FILTERS.map((filter) => (
          <Button
            key={filter.key}
            variant={activeFilter === filter.key ? "outlined" : "contained"}
            sx={{
              borderRadius: 999,
              fontWeight: 600,
              bgcolor: activeFilter === filter.key ? btnBg : "background.paper",
              color: activeFilter === filter.key ? btnColor : "grey.600",
              border: activeFilter === filter.key ? btnBorder : "none",
              minWidth: 110,
              px: 2,
              py: 1,
              boxShadow: 0,
              "&:hover": {
                bgcolor: btnHoverBg,
                color: theme.palette.text.primary,
              },
            }}
            onClick={() => handleFilterClick(filter.key)}
          >
            {t.translate(filter.key, filter.label)}
          </Button>
        ))}
      </Box>
      {coupons.length === 0 ? (
        <Box sx={{ pt: 8 }}>
          <EmptyState
            title={t.translate("no_coupon", "Aucun coupon")}
            description={t.translate("no_coupon_desc", "Aucun coupon disponible.")}
          />
        </Box>
      ) : (
        // ...existing code for coupons...
        <Box>
          {/* ...existing code for coupons... */}
        </Box>
      )}
    </LoadingScreen>
  );
}
