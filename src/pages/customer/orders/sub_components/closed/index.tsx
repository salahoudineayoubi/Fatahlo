import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Card,
  CardMedia,
  Divider,
  Tooltip,
  Button,
} from "@mui/material";
import useTranslate from "@hooks/use_translate";
import LoadingScreen from "@components/loading_screen";
import EmptyState from "@components/empty_state";
import { commandesMock } from "@utils/fake";
import styles from "../all_order/styles";

type Article = {
  id: number;
  name: string;
  image: string;
  details: string;
  color?: string;
  storage?: string;
  region?: string;
  quantity?: number;
};

type Commande = {
  id: number;
  date: string;
  total: number;
  vendeur: string;
  expediteur?: string; 
  status: string;
  livraison: string;
  articles: Article[];
};

export default function ClosedOrder() {
  const t = useTranslate();
  const [loading, setLoading] = useState(false);
  const [orders, setOrders] = useState<Commande[]>([]);

  useEffect(() => {
    setLoading(true);
    // TODO: Replace with API call for closed orders
    // fetch("/api/orders/closed")
    //   .then(res => res.json())
    //   .then((data: Commande[]) => setOrders(data))
    //   .catch(() => setOrders([]))
    //   .finally(() => setLoading(false));
    setOrders(
      (commandesMock as Commande[]).map((cmd) => ({
        ...cmd,
        expediteur: "TrustyHolding", 
      }))
    );
    setLoading(false);
  }, []);

  return (
    <LoadingScreen loading={loading}>
      <Box sx={styles.container}>
        <Box sx={styles.ordersList}>
          {orders.length === 0 ? (
            <EmptyState
              title={t.translate("no_orders_closed", "Aucune commande clôturée")}
              description={t.translate(
                "no_orders_closed_desc",
                "Vous n'avez pas de commandes clôturées pour le moment."
              )}
            />
          ) : (
            orders.map((cmd) => (
              <Card
                key={cmd.id}
                sx={{
                  ...styles.orderCard,
                  p: 0,
                  // Responsive padding and layout
                  px: { xs: 1, sm: 2 },
                  py: { xs: 1, sm: 2 },
                  mb: { xs: 2, sm: 3 },
                }}
              >
                {/* Header: screenshot layout */}
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: { xs: "column", sm: "row" },
                    alignItems: { xs: "flex-start", sm: "center" },
                    px: { xs: 1, sm: 2 },
                    pt: { xs: 1, sm: 2 },
                    gap: { xs: 1, sm: 0 },
                  }}
                >
                  <Typography
                    sx={{ fontWeight: 500, color: "#FFC107", mr: { sm: 1 } }}
                  >
                    {/* shield icon style */}
                    🛡️
                  </Typography>
                  <Typography sx={{ fontWeight: 500 }}>
                    {t.translate("order_number", "Commande")} #{cmd.id}
                  </Typography>
                  <Box
                    sx={{ flex: 1, display: { xs: "none", sm: "block" } }}
                  />
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mr: { sm: 2 }, mt: { xs: 0.5, sm: 0 } }}
                  >
                    {t.translate("order_date", "Date de commande")} : {cmd.date}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mr: { sm: 2 }, mt: { xs: 0.5, sm: 0 } }}
                  >
                    {t.translate("total", "Total")} : USD {cmd.total}
                    <Tooltip
                      title={t.translate(
                        "order_total_amount",
                        "Montant total de la commande"
                      )}
                    >
                      <span style={{ marginLeft: 4, cursor: "help" }}>ⓘ</span>
                    </Tooltip>
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mr: { sm: 2 }, mt: { xs: 0.5, sm: 0 } }}
                  >
                    {t.translate("sold_by", "Vendu par")} : {cmd.vendeur}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mr: { sm: 2 }, mt: { xs: 0.5, sm: 0 } }}
                  >
                    {t.translate("forwarded_by", "Expédié par")} : {cmd.expediteur}
                  </Typography>
                  <Typography
                    component="a"
                    href="#"
                    sx={{
                      color: "#1976d2",
                      fontWeight: 500,
                      textDecoration: "underline",
                      fontSize: 14,
                      mt: { xs: 1, sm: 0 },
                    }}
                  >
                    {t.translate("chat_online", "Discuter en ligne")}
                  </Typography>
                </Box>

                <Divider sx={{ mt: 2 }} />

                {/* Content: screenshot layout */}
                <Box sx={{ px: { xs: 1, sm: 2 }, py: { xs: 1, sm: 2 } }}>
                  <Typography sx={{ fontWeight: 600, mb: 1 }}>
                    {t.translate("order_closed", "La clôture de l'ordre")}
                  </Typography>
                  <Typography sx={{ mb: 2 }}>
                    {t.translate("delivery_before", "Livraison avant le")}{" "}
                    {cmd.livraison}
                  </Typography>
                  {cmd.articles.map((article) => (
                    <Box
                      key={article.id}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        mb: 2,
                        flexDirection: { xs: "column", sm: "row" },
                        gap: { xs: 1, sm: 0 },
                      }}
                    >
                      <CardMedia
                        component="img"
                        image={article.image}
                        alt={article.name}
                        sx={{
                          width: { xs: 48, sm: 60 },
                          height: { xs: 48, sm: 60 },
                          borderRadius: 2,
                          mr: { sm: 2 },
                          mb: { xs: 1, sm: 0 },
                        }}
                      />
                      <Box sx={{ flex: 1 }}>
                        <Typography sx={{ fontWeight: 500 }}>
                          {article.name}
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ mt: 0.5 }}
                        >
                          {article.details}
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ mt: 0.5 }}
                        >
                          {article.color}, {article.storage}, {article.region} x{" "}
                          {article.quantity} articles
                        </Typography>
                      </Box>
                    </Box>
                  ))}
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "flex-end",
                      mt: 2,
                    }}
                  >
                    <Button
                      variant="outlined"
                      sx={{
                        borderRadius: 999,
                        px: 3,
                        py: 1,
                        fontWeight: 500,
                        fontSize: 16,
                      }}
                    >
                      {t.translate(
                        "view_order_details",
                        "Voir les détails de la commande"
                      )}
                    </Button>
                  </Box>
                </Box>
              </Card>
            ))
          )}
        </Box>
      </Box>
    </LoadingScreen>
  );
}
