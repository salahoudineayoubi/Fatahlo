import React, { useState } from "react";
import {
  Box,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  CircularProgress,
  Alert,
  TextField,
  Button,
} from "@mui/material";
import { useQuery } from "@apollo/client";
import { GET_CJ_ORDER_DETAIL } from "../../../../api/apollo/endpoints/cj/products";

export default function OrderDetails() {
  const [orderId, setOrderId] = useState("");
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const { data, loading, error } = useQuery(GET_CJ_ORDER_DETAIL, {
    variables: { orderId: submittedId },
    skip: !submittedId,
    fetchPolicy: "network-only",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedId(orderId.trim());
  };

  const order = data?.cjOrderDetail?.data;

  return (
    <Box sx={{ maxWidth: 900, mx: "auto", mt: 4 }}>
      <Typography variant="h5" mb={2}>
        Order Details
      </Typography>
      <Box component="form" onSubmit={handleSubmit} sx={{ mb: 3 }}>
        <TextField
          label="Order ID"
          value={orderId}
          onChange={e => setOrderId(e.target.value)}
          required
          fullWidth
        />
        <Button type="submit" variant="contained" sx={{ mt: 2 }}>
          Search
        </Button>
      </Box>
      {loading && <CircularProgress />}
      {error && <Alert severity="error">{error.message}</Alert>}
      {order && (
        <Paper sx={{ p: 3 }}>
          <Typography variant="subtitle1" mb={1}>
            Order Number: {order.orderNum}
          </Typography>
          <Typography variant="subtitle2" mb={1}>
            Status: {order.orderStatus}
          </Typography>
          <Typography variant="body2" mb={1}>
            Platform Order ID: {order.platformOrderId}
          </Typography>
          <Typography variant="body2" mb={1}>
            CJ Order ID: {order.cjOrderId}
          </Typography>
          <Typography variant="body2" mb={1}>
            Customer: {order.shippingCustomerName}
          </Typography>
          <Typography variant="body2" mb={1}>
            Country: {order.shippingCountryCode}
          </Typography>
          <Typography variant="body2" mb={1}>
            Province: {order.shippingProvince}
          </Typography>
          <Typography variant="body2" mb={1}>
            City: {order.shippingCity}
          </Typography>
          <Typography variant="body2" mb={1}>
            Phone: {order.shippingPhone}
          </Typography>
          <Typography variant="body2" mb={1}>
            Address: {order.shippingAddress}
          </Typography>
          <Typography variant="body2" mb={1}>
            Remark: {order.remark}
          </Typography>
          <Typography variant="body2" mb={1}>
            Order Weight: {order.orderWeight}
          </Typography>
          <Typography variant="body2" mb={1}>
            Amount: {order.orderAmount}
          </Typography>
          <Typography variant="body2" mb={1}>
            Product Amount: {order.productAmount}
          </Typography>
          <Typography variant="body2" mb={1}>
            Postage Amount: {order.postageAmount}
          </Typography>
          <Typography variant="body2" mb={1}>
            Logistics: {order.logisticName}
          </Typography>
          <Typography variant="body2" mb={1}>
            Track Number: {order.trackNumber}
          </Typography>
          <Typography variant="body2" mb={1}>
            Created: {order.createDate}
          </Typography>
          <Typography variant="body2" mb={1}>
            Payment Date: {order.paymentDate}
          </Typography>
          <Typography variant="body2" mb={1}>
            Is Complete: {order.isComplete ? "Yes" : "No"}
          </Typography>
          <Typography variant="body2" mb={1}>
            From Country Code: {order.fromCountryCode}
          </Typography>
          <Typography variant="h6" mt={2}>
            Products
          </Typography>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>VID</TableCell>
                <TableCell>Quantity</TableCell>
                <TableCell>Sell Price</TableCell>
                <TableCell>Line Item ID</TableCell>
                <TableCell>Store Line Item ID</TableCell>
                <TableCell>POD Properties</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {order.productList?.map((prod: any, idx: number) => (
                <TableRow key={idx}>
                  <TableCell>{prod.vid}</TableCell>
                  <TableCell>{prod.quantity}</TableCell>
                  <TableCell>{prod.sellPrice}</TableCell>
                  <TableCell>{prod.lineItemId}</TableCell>
                  <TableCell>{prod.storeLineItemId}</TableCell>
                  <TableCell>
                    {prod.podPropertiesInfo
                      ? <pre style={{ whiteSpace: "pre-wrap", fontSize: 10 }}>{JSON.stringify(prod.podPropertiesInfo, null, 2)}</pre>
                      : "-"}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>
      )}
      {submittedId && !loading && !order && (
        <Alert severity="info" sx={{ mt: 2 }}>
          No order found for this ID.
        </Alert>
      )}
    </Box>
  );
}