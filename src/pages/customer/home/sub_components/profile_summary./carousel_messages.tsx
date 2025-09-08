import React from "react";
import { Box, Typography, Button, useTheme } from "@mui/material";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import UpdateIcon from "@mui/icons-material/Update";
import PersonIcon from "@mui/icons-material/Person";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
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
      text: t.translate("personalize_experience", "Personnalisez votre expérience sur KolayExpress"),
      button: t.translate("complete_profile", "Compléter le profil"),
      link: "/customer/profile",
      icon: <PersonIcon color="primary" sx={{ mr: 1 }} />,
    },
    {
      text: t.translate("add_info_unlock_services", "Ajoutez vos infos pour débloquer tous les services"),
      button: t.translate("update", "Mettre à jour"),
      link: "/customer/profile",
      icon: <UpdateIcon color="primary" sx={{ mr: 1 }} />,
    },
    {
      text: t.translate("discover_weekly_promos", "Découvrez nos promos exclusives de la semaine"),
      button: t.translate("see_offers", "Voir les offres"),
      link: "/customer/coupons",
      icon: <LocalOfferIcon color="primary" sx={{ mr: 1 }} />,
    },
    {
      text: t.translate("track_orders_realtime", "Suivez vos commandes en temps réel"),
      button: t.translate("my_orders", "Mes commandes"),
      link: "/customer/orders",
      icon: <LocalShippingIcon color="primary" sx={{ mr: 1 }} />,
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