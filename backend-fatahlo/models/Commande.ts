interface Order {
  id: string;
  products: { productId: string; quantity: number }[];
  total: number;
  customer: {
    name: string;
    email: string;
    address: string;
    phone?: string;
  };
  status: "pending" | "processing" | "shipped" | "delivered";
  createdAt: Date;
  updatedAt: Date;
}
