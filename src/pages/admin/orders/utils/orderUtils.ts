// Exemple de fonctions utilitaires pour les commandes CJ

// Formater le statut de la commande pour l'affichage
export function formatOrderStatus(status: string): string {
  switch (status) {
    case "pending_payment":
      return "Pending Payment";
    case "pending_shipping":
      return "Pending Shipping";
    case "pending_delivery":
      return "Pending Delivery";
    case "to_confirm":
      return "To Confirm";
    case "completed":
      return "Completed";
    case "closed":
      return "Closed";
    case "refund":
      return "Refund";
    default:
      return status;
  }
}

// Formater le montant en USD
export function formatAmount(amount: string | number): string {
  if (!amount) return "$0.00";
  const num = typeof amount === "string" ? parseFloat(amount) : amount;
  return `$${num.toFixed(2)}`;
}

// Extraire le nom du client (sécurité)
export function safeCustomerName(name?: string): string {
  if (!name) return "N/A";
  return name.length > 32 ? name.slice(0, 29) + "..." : name;
}

// Exemple d'utilisation dans un composant :
// import { formatOrderStatus, formatAmount, safeCustomerName } from "../utils/orderUtils";