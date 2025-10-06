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
  TableContainer,
  TablePagination,
  IconButton,
  Tooltip,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { useQuery, useMutation } from "@apollo/client";
import { GET_CJ_ORDER_LIST, DELETE_CJ_ORDER, CONFIRM_CJ_ORDER } from "../../../../api/apollo/endpoints/cj/products";

export default function OrderList() {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(20);

  const { data, loading, error, refetch } = useQuery(GET_CJ_ORDER_LIST, {
    variables: { pageNum: page + 1, pageSize: rowsPerPage },
    fetchPolicy: "network-only",
  });

  const [deleteCJOrder, { loading: deleting, error: deleteError }] = useMutation(DELETE_CJ_ORDER, {
    onCompleted: () => {
      refetch();
    },
  });

  const [confirmCJOrder, { loading: confirming, error: confirmError }] = useMutation(CONFIRM_CJ_ORDER, {
    onCompleted: () => {
      refetch();
    },
  });

  const orders = data?.cjOrderList?.data?.list || [];
  const total = data?.cjOrderList?.data?.total || 0;

  const handleChangePage = (_: any, newPage: number) => {
    setPage(newPage);
    refetch({ pageNum: newPage + 1, pageSize: rowsPerPage });
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newSize = parseInt(event.target.value, 10);
    setRowsPerPage(newSize);
    setPage(0);
    refetch({ pageNum: 1, pageSize: newSize });
  };

  const handleDelete = (orderId: string) => {
    if (window.confirm("Are you sure you want to delete this order?")) {
      deleteCJOrder({ variables: { orderId } });
    }
  };

  const handleConfirm = (orderId: string) => {
    if (window.confirm("Confirmer cette commande CJ ?")) {
      confirmCJOrder({ variables: { orderId } });
    }
  };

  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h5" mb={2}>
        All CJ Orders
      </Typography>
      {loading && <CircularProgress />}
      {error && <Alert severity="error">{error.message}</Alert>}
      {deleteError && <Alert severity="error">{deleteError.message}</Alert>}
      {confirmError && <Alert severity="error">{confirmError.message}</Alert>}
      {orders.length > 0 ? (
        <Paper>
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Order ID</TableCell>
                  <TableCell>Order Number</TableCell>
                  <TableCell>CJ Order ID</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Customer</TableCell>
                  <TableCell>Country Code</TableCell>
                  <TableCell>Province</TableCell>
                  <TableCell>City</TableCell>
                  <TableCell>Phone</TableCell>
                  <TableCell>Address</TableCell>
                  <TableCell>Remark</TableCell>
                  <TableCell>Order Weight</TableCell>
                  <TableCell>Order Amount</TableCell>
                  <TableCell>Product Amount</TableCell>
                  <TableCell>Postage Amount</TableCell>
                  <TableCell>Logistics</TableCell>
                  <TableCell>Track Number</TableCell>
                  <TableCell>Created</TableCell>
                  <TableCell>Payment Date</TableCell>
                  <TableCell>Products</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {orders.map((order: any) => (
                  <TableRow key={order.orderId}>
                    <TableCell>{order.orderId}</TableCell>
                    <TableCell>{order.orderNum}</TableCell>
                    <TableCell>{order.cjOrderId}</TableCell>
                    <TableCell>{order.orderStatus}</TableCell>
                    <TableCell>{order.shippingCustomerName}</TableCell>
                    <TableCell>{order.shippingCountryCode}</TableCell>
                    <TableCell>{order.shippingProvince}</TableCell>
                    <TableCell>{order.shippingCity}</TableCell>
                    <TableCell>{order.shippingPhone}</TableCell>
                    <TableCell>{order.shippingAddress}</TableCell>
                    <TableCell>{order.remark}</TableCell>
                    <TableCell>{order.orderWeight}</TableCell>
                    <TableCell>{order.orderAmount}</TableCell>
                    <TableCell>{order.productAmount}</TableCell>
                    <TableCell>{order.postageAmount}</TableCell>
                    <TableCell>{order.logisticName}</TableCell>
                    <TableCell>{order.trackNumber}</TableCell>
                    <TableCell>{order.createDate}</TableCell>
                    <TableCell>{order.paymentDate}</TableCell>
                    <TableCell>
                      {Array.isArray(order.productList)
                        ? order.productList.map((p: any, idx: number) => (
                            <div key={idx}>{JSON.stringify(p)}</div>
                          ))
                        : "-"}
                    </TableCell>
                    <TableCell>
                      <Tooltip title="Delete Order">
                        <span>
                          <IconButton
                            color="error"
                            size="small"
                            onClick={() => handleDelete(order.orderId)}
                            disabled={deleting}
                          >
                            <DeleteIcon />
                          </IconButton>
                        </span>
                      </Tooltip>
                      <Tooltip title="Confirmer la commande">
                        <span>
                          <IconButton
                            color="primary"
                            size="small"
                            onClick={() => handleConfirm(order.orderId)}
                            disabled={confirming}
                          >
                            <CheckCircleIcon />
                          </IconButton>
                        </span>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            component="div"
            count={total}
            page={page}
            onPageChange={handleChangePage}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            rowsPerPageOptions={[10, 20, 50, 100]}
          />
        </Paper>
      ) : (
        !loading && <Alert severity="info">No orders found.</Alert>
      )}
    </Box>
  );
}