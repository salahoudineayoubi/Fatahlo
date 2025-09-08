import React, { useState, useEffect } from "react";
import LoadingScreen from "@components/loading_screen";
import EmptyState from "@components/empty_state";
import useTranslate from "@hooks/use_translate";

export default function CompletedOrder() {
  const t = useTranslate();
  const [loading, setLoading] = useState(false);
  const [orders, setOrders] = useState([]); // completed orders

  useEffect(() => {
    setLoading(true);
    // TODO: Replace with API call
    // fetch("/api/orders/completed")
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
          title={t.translate("no_orders_completed", "Aucune commande complétée")}
          description={t.translate("no_orders_completed_desc", "Vous n'avez pas de commandes complétées pour le moment.")}
        />
      ) : (
        // ...render completed orders here...
        <></>
      )}
    </LoadingScreen>
  );
}
