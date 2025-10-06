import React from "react";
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
} from "@mui/material";
import { useQuery, gql } from "@apollo/client";

// À adapter selon ton schéma GraphQL côté backend
const GET_TO_CONFIRM_ORDERS = gql`
  query GetToConfirmOrders {
    toConfirmOrders {
      orderId
      orderNumber
      orderStatus
      shippingCustomerName
      shippingCountry
      orderAmount
      actualPayment
      cjPayUrl
    }
  }
`;

export default function OrderListToConfirm() {
  const { data, loading, error } = useQuery(GET_TO_CONFIRM_ORDERS);

  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h5" mb={2}>
        Orders To Confirm
      </Typography>
      {loading && <CircularProgress />}
      {error && <Alert severity="error">{error.message}</Alert>}
      {data?.toConfirmOrders?.length > 0 ? (
        <Paper>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Order ID</TableCell>
                <TableCell>Order Number</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Customer</TableCell>
                <TableCell>Country</TableCell>
                <TableCell>Amount</TableCell>
                <TableCell>Paid</TableCell>
                <TableCell>Pay Link</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data.toConfirmOrders.map((order: any) => (
                <TableRow key={order.orderId}>
                  <TableCell>{order.orderId}</TableCell>
                  <TableCell>{order.orderNumber}</TableCell>
                  <TableCell>{order.orderStatus}</TableCell>
                  <TableCell>{order.shippingCustomerName}</TableCell>
                  <TableCell>{order.shippingCountry}</TableCell>
                  <TableCell>{order.orderAmount}</TableCell>
                  <TableCell>{order.actualPayment}</TableCell>
                  <TableCell>
                    {order.cjPayUrl ? (
                      <a href={order.cjPayUrl} target="_blank" rel="noopener noreferrer">
                        Pay
                      </a>
                    ) : (
                      "-"
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>
      ) : (
        !loading && <Alert severity="info">No orders to confirm found.</Alert>
      )}
    </Box>
  );
}