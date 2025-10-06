import React from "react";
import { Button, CircularProgress, Alert } from "@mui/material";
import { useMutation } from "@apollo/client";
import { SAVE_GENERATE_PARENT_ORDER } from "../../../../api/apollo/endpoints/cj/products";

export default function GenerateParentOrderButton({ shipmentOrderId }: { shipmentOrderId: string }) {
  const [saveParentOrder, { loading, error, data }] = useMutation(SAVE_GENERATE_PARENT_ORDER);

  const handleClick = () => {
    saveParentOrder({ variables: { shipmentOrderId } });
  };

  return (
    <>
      <Button
        variant="contained"
        color="success"
        onClick={handleClick}
        disabled={loading}
        sx={{ mt: 2 }}
      >
        {loading ? <CircularProgress size={24} /> : "Générer la commande parent"}
      </Button>
      {error && <Alert severity="error" sx={{ mt: 2 }}>{error.message}</Alert>}
      {data?.saveGenerateParentOrder?.success && (
        <Alert severity="success" sx={{ mt: 2 }}>
          Commande parent générée avec succès !
        </Alert>
      )}
    </>
  );
}