import React, { useState, useEffect } from "react";
import LoadingScreen from "@components/loading_screen";
import EmptyState from "@components/empty_state";
import useTranslate from "@hooks/use_translate";

export default function PendingDeliveryOrder() {
  const t = useTranslate();
  const [loading, setLoading] = useState(false);
  const [orders, setOrders] = useState([]); // pending delivery orders

  useEffect(() => {
    setLoading(true);
    // TODO: Replace with API call
    // fetch("/api/orders/pending_delivery")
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
          title={t.translate("no_orders_pending_delivery", "Aucune commande en attente de livraison")}
          description={t.translate("no_orders_pending_delivery_desc", "Vous n'avez pas de commandes à livrer pour le moment.")}
        />
      ) : (
        // ...render pending delivery orders here...
        <></>
      )}
    </LoadingScreen>
  );
}
