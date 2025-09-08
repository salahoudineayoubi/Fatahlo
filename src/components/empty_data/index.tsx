import React from "react";
import { Box, Typography } from "@mui/material";
import NoDataImg from "@assets/images/payments/no_data.png";
import useTranslate from "@hooks/use_translate";

export default function EmptyData({
  title,
  description,
}: {
  title?: string;
  description?: string;
}) {
  const t = useTranslate();
  return (
    <Box sx={{ textAlign: "center", py: 6, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <Box
        component="img"
        src={NoDataImg}
        alt={t.translate("no_data", "Aucune donnée")}
        sx={{ width: 120, height: 120, mb: 2, opacity: 0.8, mx: "auto" }}
      />
      <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
        {title ?? t.translate("no_data", "Aucune donnée")}
      </Typography>
      <Typography color="text.secondary">
        {description ?? t.translate("no_data_desc", "Aucune donnée disponible pour le moment.")}
      </Typography>
    </Box>
  );
}
