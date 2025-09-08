import React from "react";
import EmptyState from "@components/empty_state";
import useTranslate from "@hooks/use_translate";

export default function SuppliersList() {
  const t = useTranslate();
  return (
    <EmptyState
      title={t.translate("no_favorite_suppliers", "Vous n'avez aucun fournisseur favorisé")}
      description={t.translate(
        "no_favorite_suppliers_desc",
        "Vous voyez quelque chose que vous aimez mais pas prêt à acheter ? Nous allons le garder à économiser pour vous dans vos favoris."
      )}
    />
  );
}