import React, { useState, useEffect } from "react";
import LoadingScreen from "@components/loading_screen";
import EmptyState from "@components/empty_state";
import useTranslate from "@hooks/use_translate";

export default function RefundOrder() {
  const t = useTranslate();
  const [loading, setLoading] = useState(false);
  const [orders, setOrders] = useState([]); // refund/after-sale orders

  useEffect(() => {
    setLoading(true);
    // TODO: Replace with API call
    // fetch("/api/orders/refund")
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
          title={t.translate("no_orders_refund", "Aucun remboursement / après-vente")}
          description={t.translate("no_orders_refund_desc", "Vous n'avez pas de commandes en remboursement ou après-vente.")}
        />
      ) : (
        // ...render refund/after-sale orders here...
        <></>
      )}
    </LoadingScreen>
  );
}
