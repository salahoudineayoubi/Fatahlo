import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Alert,
  CircularProgress,
} from "@mui/material";

interface OrderCreateFormProps {
  onSubmit: (input: any) => void;
  loading?: boolean;
  error?: string | null;
  successMsg?: string | null;
}

export default function OrderCreateForm({
  onSubmit,
  loading,
  error,
  successMsg,
}: OrderCreateFormProps) {
  const [form, setForm] = useState({
    orderNumber: "",
    shippingCountry: "",
    shippingCountryCode: "",
    shippingProvince: "",
    shippingCity: "",
    shippingCustomerName: "",
    shippingAddress: "",
    logisticName: "",
    fromCountryCode: "",
    products: [{ vid: "", quantity: 1 }],
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleProductChange = (e: React.ChangeEvent<HTMLInputElement>, idx: number) => {
    const products = [...form.products];
    products[idx] = { ...products[idx], [e.target.name]: e.target.value };
    setForm({ ...form, products });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ maxWidth: 600, mx: "auto", mt: 4 }}>
      <Typography variant="h5" mb={2}>
        Create CJ Order
      </Typography>
      <TextField
        label="Order Number"
        name="orderNumber"
        value={form.orderNumber}
        onChange={handleChange}
        required
        fullWidth
        margin="normal"
      />
      <TextField
        label="Shipping Country"
        name="shippingCountry"
        value={form.shippingCountry}
        onChange={handleChange}
        required
        fullWidth
        margin="normal"
      />
      <TextField
        label="Shipping Country Code"
        name="shippingCountryCode"
        value={form.shippingCountryCode}
        onChange={handleChange}
        required
        fullWidth
        margin="normal"
      />
      <TextField
        label="Shipping Province"
        name="shippingProvince"
        value={form.shippingProvince}
        onChange={handleChange}
        required
        fullWidth
        margin="normal"
      />
      <TextField
        label="Shipping City"
        name="shippingCity"
        value={form.shippingCity}
        onChange={handleChange}
        required
        fullWidth
        margin="normal"
      />
      <TextField
        label="Customer Name"
        name="shippingCustomerName"
        value={form.shippingCustomerName}
        onChange={handleChange}
        required
        fullWidth
        margin="normal"
      />
      <TextField
        label="Shipping Address"
        name="shippingAddress"
        value={form.shippingAddress}
        onChange={handleChange}
        required
        fullWidth
        margin="normal"
      />
      <TextField
        label="Logistic Name"
        name="logisticName"
        value={form.logisticName}
        onChange={handleChange}
        required
        fullWidth
        margin="normal"
      />
      <TextField
        label="From Country Code"
        name="fromCountryCode"
        value={form.fromCountryCode}
        onChange={handleChange}
        required
        fullWidth
        margin="normal"
      />
      <Typography variant="subtitle1" mt={2}>
        Product(s)
      </Typography>
      {form.products.map((product, idx) => (
        <Box key={idx} sx={{ display: "flex", gap: 2, mb: 2 }}>
          <TextField
            label="Variant ID"
            name="vid"
            value={product.vid}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleProductChange(e, idx)}
            required
          />
          <TextField
            label="Quantity"
            name="quantity"
            type="number"
            value={product.quantity}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleProductChange(e, idx)}
            required
          />
        </Box>
      ))}
      <Box mt={2}>
        <Button type="submit" variant="contained" disabled={loading} fullWidth>
          {loading ? <CircularProgress size={24} /> : "Create Order"}
        </Button>
      </Box>
      {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
      {successMsg && (
        <Alert severity="success" sx={{ mt: 2 }}>
          {successMsg}
        </Alert>
      )}
    </Box>
  );
}