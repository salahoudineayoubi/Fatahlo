import React from "react";
import EmptyData from "@components/empty_data";

// Prépare le terrain pour l'API
// const [loading, setLoading] = React.useState(false);
// const [refunds, setRefunds] = React.useState([]);

// React.useEffect(() => {
//   setLoading(true);
//   // fetch refunds from API
//   setLoading(false);
// }, []);

export default function RefundPendingTab() {
  return (
    <EmptyData
      title="Aucune donnée"
    />
  );
}
