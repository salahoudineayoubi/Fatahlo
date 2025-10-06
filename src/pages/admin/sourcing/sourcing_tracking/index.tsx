import React, { useState } from "react";
import { useQuery } from "@apollo/client";
import { QUERY_CJ_SOURCING } from "../../../../api/apollo/endpoints/cj/products";
import {
  Box,
  TextField,
  Button,
  Typography,
  CircularProgress,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";

export default function SourcingTracking() {
  const [sourceId, setSourceId] = useState("");
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const { data, loading, error } = useQuery(QUERY_CJ_SOURCING, {
    variables: { sourceIds: submittedId ? [submittedId] : [] },
    skip: !submittedId,
    fetchPolicy: "network-only",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedId(sourceId.trim());
  };

  return (
    <Box sx={{ maxWidth: 600, mx: "auto", mt: 4 }}>
      <Typography variant="h5" mb={2}>Sourcing Tracking</Typography>
      <Box component="form" onSubmit={handleSubmit} sx={{ mb: 3 }}>
        <TextField
          label="CJ Sourcing ID"
          value={sourceId}
          onChange={e => setSourceId(e.target.value)}
          required
          fullWidth
        />
        <Button type="submit" variant="contained" sx={{ mt: 2 }}>
          Track Sourcing
        </Button>
      </Box>
      {loading && <CircularProgress />}
      {error && <Alert severity="error">{error.message}</Alert>}
      {data?.queryCJSourcing?.data?.length > 0 && (
        <Paper sx={{ mt: 2 }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Sourcing ID</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Status (CN)</TableCell>
                <TableCell>CJ Product ID</TableCell>
                <TableCell>CJ Variant SKU</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data.queryCJSourcing.data.map((row: any) => (
                <TableRow key={row.sourceId}>
                  <TableCell>{row.sourceId}</TableCell>
                  <TableCell>{row.sourceStatus}</TableCell>
                  <TableCell>{row.sourceStatusStr}</TableCell>
                  <TableCell>{row.cjProductId}</TableCell>
                  <TableCell>{row.cjVariantSku}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>
      )}
      {data?.queryCJSourcing?.data?.length === 0 && submittedId && !loading && (
        <Alert severity="info" sx={{ mt: 2 }}>
          No sourcing found for this ID.
        </Alert>
      )}
    </Box>
  );
}