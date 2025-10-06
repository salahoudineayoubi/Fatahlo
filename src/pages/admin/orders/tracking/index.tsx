import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  CircularProgress,
  Alert,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
} from "@mui/material";
import { useQuery, gql } from "@apollo/client";

// À adapter selon ton backend : il faut une query pour récupérer le tracking d'une commande
const GET_ORDER_TRACKING = gql`
  query GetOrderTracking($orderId: String!) {
    orderTracking(orderId: $orderId) {
      orderId
      trackingNumber
      carrier
      status
      history {
        date
        location
        description
      }
    }
  }
`;

export default function OrderTracking() {
  const [orderId, setOrderId] = useState("");
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const { data, loading, error } = useQuery(GET_ORDER_TRACKING, {
    variables: { orderId: submittedId },
    skip: !submittedId,
    fetchPolicy: "network-only",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedId(orderId.trim());
  };

  return (
    <Box sx={{ maxWidth: 700, mx: "auto", mt: 4 }}>
      <Typography variant="h5" mb={2}>
        Order Tracking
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
          Track
        </Button>
      </Box>
      {loading && <CircularProgress />}
      {error && <Alert severity="error">{error.message}</Alert>}
      {data?.orderTracking && (
        <Paper sx={{ p: 3 }}>
          <Typography variant="subtitle1" mb={1}>
            Tracking Number: {data.orderTracking.trackingNumber}
          </Typography>
          <Typography variant="body2" mb={1}>
            Carrier: {data.orderTracking.carrier}
          </Typography>
          <Typography variant="body2" mb={1}>
            Status: {data.orderTracking.status}
          </Typography>
          <Typography variant="h6" mt={2}>
            History
          </Typography>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Date</TableCell>
                <TableCell>Location</TableCell>
                <TableCell>Description</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data.orderTracking.history.map((event: any, idx: number) => (
                <TableRow key={idx}>
                  <TableCell>{event.date}</TableCell>
                  <TableCell>{event.location}</TableCell>
                  <TableCell>{event.description}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>
      )}
      {submittedId && !loading && !data?.orderTracking && (
        <Alert severity="info" sx={{ mt: 2 }}>
          No tracking information found for this order.
        </Alert>
      )}
    </Box>
  );
}