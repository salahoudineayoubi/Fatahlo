import React from "react";
import EmptyData from "@components/empty_data";

// Prépare le terrain pour l'API
// const [loading, setLoading] = React.useState(false);
// const [payments, setPayments] = React.useState([]);

// React.useEffect(() => {
//   setLoading(true);
//   // fetch payments from API
//   setLoading(false);
// }, []);

export default function PaymentTab() {
  return (
    <EmptyData
      title="Aucune donnée"
    />
  );
}
