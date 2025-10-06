import React, { useState } from "react";
import { useMutation } from "@apollo/client";
import { CREATE_CJ_SOURCING } from "../../../../api/apollo/endpoints/cj/products";
import {
  Box,
  Button,
  TextField,
  Typography,
  Alert,
  CircularProgress,
} from "@mui/material";

export default function SourcingCreateForm() {
  const [form, setForm] = useState({
    productName: "",
    productImage: "",
    productUrl: "",
    remark: "",
    price: "",
    thirdProductId: "",
    thirdVariantId: "",
    thirdProductSku: "",
  });

  const [createCJSourcing, { data, loading, error }] = useMutation(CREATE_CJ_SOURCING);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createCJSourcing({ variables: form });
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ maxWidth: 500, mx: "auto", mt: 4 }}>
      <Typography variant="h5" mb={2}>Create Sourcing Request</Typography>
      <TextField
        label="Product Name"
        name="productName"
        value={form.productName}
        onChange={handleChange}
        required
        fullWidth
        margin="normal"
      />
      <TextField
        label="Product Image URL"
        name="productImage"
        value={form.productImage}
        onChange={handleChange}
        required
        fullWidth
        margin="normal"
      />
      <TextField
        label="Product URL"
        name="productUrl"
        value={form.productUrl}
        onChange={handleChange}
        fullWidth
        margin="normal"
      />
      <TextField
        label="Remark"
        name="remark"
        value={form.remark}
        onChange={handleChange}
        fullWidth
        margin="normal"
      />
      <TextField
        label="Price"
        name="price"
        value={form.price}
        onChange={handleChange}
        fullWidth
        margin="normal"
      />
      <TextField
        label="Third Product ID"
        name="thirdProductId"
        value={form.thirdProductId}
        onChange={handleChange}
        fullWidth
        margin="normal"
      />
      <TextField
        label="Third Variant ID"
        name="thirdVariantId"
        value={form.thirdVariantId}
        onChange={handleChange}
        fullWidth
        margin="normal"
      />
      <TextField
        label="Third Product SKU"
        name="thirdProductSku"
        value={form.thirdProductSku}
        onChange={handleChange}
        fullWidth
        margin="normal"
      />
      <Box mt={2}>
        <Button type="submit" variant="contained" disabled={loading} fullWidth>
          {loading ? <CircularProgress size={24} /> : "Create Sourcing"}
        </Button>
      </Box>
      {error && <Alert severity="error" sx={{ mt: 2 }}>{error.message}</Alert>}
      {data?.createCJSourcing?.success && (
        <Alert severity="success" sx={{ mt: 2 }}>
          Sourcing created! CJ Sourcing ID: {data.createCJSourcing.data.cjSourcingId}
        </Alert>
      )}
    </Box>
  );
}