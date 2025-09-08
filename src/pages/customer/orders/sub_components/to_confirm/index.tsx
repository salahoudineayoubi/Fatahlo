import React, { useState, useEffect } from "react";
import { Box, Typography } from "@mui/material";
import LoadingScreen from "@components/loading_screen";
import EmptyState from "@components/empty_state";
import useTranslate from "@hooks/use_translate";

export default function ToConfirmOrder() {
  const t = useTranslate();
  const [loading, setLoading] = useState(false);
  const [orders, setOrders] = useState([]); // orders to confirm

  useEffect(() => {
    setLoading(true);
    // TODO: Replace with API call
    // fetch("/api/orders/to_confirm")
    //   .then(res => res.json())
    //   .then(data => setOrders(data))
    //   .finally(() => setLoading(false));
    setOrders([]); // mock empty for now
    setLoading(false);
  }, []);

  return (
    <LoadingScreen loading={loading}>
      {orders.length === 0 ? (
        <EmptyState
          title={t.translate("no_orders_to_confirm", "Aucune commande à confirmer")}
          description={t.translate("no_orders_to_confirm_desc", "Vous n'avez pas de commandes en attente de confirmation.")}
        />
      ) : (
        // ...render orders to confirm here...
        <></>
      )}
    </LoadingScreen>
  );
}
