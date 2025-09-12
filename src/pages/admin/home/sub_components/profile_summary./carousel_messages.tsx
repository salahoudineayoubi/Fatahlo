import React from "react";
import { Box, Typography, Button, useTheme } from "@mui/material";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
import InventoryIcon from "@mui/icons-material/Inventory";
import LocalFireDepartmentIcon from "@mui/icons-material/LocalFireDepartment";
import BoltIcon from "@mui/icons-material/Bolt";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import BarChartIcon from "@mui/icons-material/BarChart";
import GroupIcon from "@mui/icons-material/Group";
import useTranslate from "@hooks/use_translate";
import Link from "@components/link";
export interface CarouselMessage {
  text: string;
  button: string;
  link: string;
  icon?: React.ReactNode;
}
export function useCarouselMessages() {
  const t = useTranslate();
  return [
    {
      text: t.translate("monthly_revenue", "💰 Vous avez gagné 12 450 € ce mois-ci !"),
      button: t.translate("view_stats", "Voir mes stats"),
      link: "/admin/statistics",
      icon: <MonetizationOnIcon color="primary" sx={{ mr: 1 }} />,
    },
    {
      text: t.translate("pending_orders", "📦 8 commandes en attente de traitement"),
      button: t.translate("manage_orders", "Gérer les commandes"),
      link: "/admin/orders",
      icon: <InventoryIcon color="primary" sx={{ mr: 1 }} />,
    },
    {
      text: t.translate("top_product", "🔥 Produit le plus vendu : Montre connectée X12"),
      button: t.translate("view_product", "Voir le produit"),
      link: "/admin/products/123",
      icon: <LocalFireDepartmentIcon color="primary" sx={{ mr: 1 }} />,
    },
    {
      text: t.translate("tip_automation", "⚡ Astuce : automatisez vos commandes via API fournisseur"),
      button: t.translate("configure_api", "Configurer l’API"),
      link: "/admin/settings/supplier",
      icon: <BoltIcon color="primary" sx={{ mr: 1 }} />,
    },
    {
      text: t.translate("shipped_today", "🚚 15 commandes expédiées aujourd’hui – bravo !"),
      button: t.translate("track_shipments", "Suivi expéditions"),
      link: "/admin/orders/shipped",
      icon: <LocalShippingIcon color="primary" sx={{ mr: 1 }} />,
    },
    {
      text: t.translate("conversion_rate", "📊 Taux de conversion actuel : 3.8 % – optimisez vos pages produits"),
      button: t.translate("improve_conversion", "Améliorer"),
      link: "/admin/analytics/conversion",
      icon: <BarChartIcon color="primary" sx={{ mr: 1 }} />,
    },
    {
      text: t.translate("new_customers", "👥 24 nouveaux clients inscrits cette semaine"),
      button: t.translate("view_customers", "Voir clients"),
      link: "/admin/customers",
      icon: <GroupIcon color="primary" sx={{ mr: 1 }} />,
    },
  ];
}

export function CarouselMessageItem({ message }: { message: CarouselMessage }) {
  const theme = useTheme();
  return (
    <Box
      sx={{
        width: "100%",
        bgcolor: theme.palette.background.default,
        borderRadius: 2,
        px: 3,
        py: 2,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        minWidth: 0,
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center" }}>
        {message.icon}
        <Typography sx={{ fontWeight: 600, fontSize: 16 }}>
          {message.text}
        </Typography>
      </Box>
      <Button
        component={Link}
        href={message.link}
        variant="text"
        size="small"
        endIcon={<span style={{ fontSize: 18 }}>›</span>}
        sx={{
          fontWeight: 600,
          fontSize: 14,
          textTransform: "none",
        }}
      >
        {message.button}
      </Button>
    </Box>
  );
}

export default CarouselMessageItem;
