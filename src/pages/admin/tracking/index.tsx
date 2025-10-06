import React, { useState } from "react";
import {
  Box,
  Typography,
  Button,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TextField,
  CircularProgress,
  Alert,
} from "@mui/material";
import { useTheme } from "@mui/material";
import { useLazyQuery } from "@apollo/client";
import { CJ_TRACK_INFO } from "../../../api/apollo/endpoints/cj/products";

export default function TrackingPage() {
  const theme = useTheme();
  const [trackInput, setTrackInput] = useState("");
  const [trackNumbers, setTrackNumbers] = useState<string[]>([]);
  const [fetchTrackInfo, { data, loading, error }] = useLazyQuery(CJ_TRACK_INFO);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numbers = trackInput
      .split(/[\s,;]+/)
      .map((n) => n.trim())
      .filter((n) => n);
    setTrackNumbers(numbers);
    if (numbers.length > 0) {
      fetchTrackInfo({ variables: { trackNumbers: numbers } });
    }
  };

  const results = data?.cjTrackInfo?.data || [];

  return (
    <Box sx={{ bgcolor: theme.palette.background.default, minHeight: "100vh", p: { xs: 2, md: 4 } }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 600 }}>
        Suivi des colis CJ
      </Typography>
      <Paper sx={{ p: 3, mb: 3, maxWidth: 600 }}>
        <form onSubmit={handleSubmit}>
          <TextField
            label="Numéro(s) de suivi (séparés par virgule, espace ou retour à la ligne)"
            value={trackInput}
            onChange={e => setTrackInput(e.target.value)}
            fullWidth
            multiline
            minRows={2}
            sx={{ mb: 2 }}
            required
          />
          <Button type="submit" variant="contained" disabled={loading}>
            {loading ? <CircularProgress size={20} /> : "Rechercher"}
          </Button>
        </form>
        {error && <Alert severity="error" sx={{ mt: 2 }}>{error.message}</Alert>}
      </Paper>
      {results.length > 0 && (
        <Paper sx={{ p: 2 }}>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Numéro de suivi</TableCell>
                <TableCell>Transporteur</TableCell>
                <TableCell>De</TableCell>
                <TableCell>À</TableCell>
                <TableCell>Jour livraison</TableCell>
                <TableCell>Heure livraison</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Last mile carrier</TableCell>
                <TableCell>Last track number</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {results.map((row: any, idx: number) => (
                <TableRow key={idx}>
                  <TableCell>{row.trackingNumber}</TableCell>
                  <TableCell>{row.logisticName}</TableCell>
                  <TableCell>{row.trackingFrom}</TableCell>
                  <TableCell>{row.trackingTo}</TableCell>
                  <TableCell>{row.deliveryDay}</TableCell>
                  <TableCell>{row.deliveryTime}</TableCell>
                  <TableCell>{row.trackingStatus}</TableCell>
                  <TableCell>{row.lastMileCarrier}</TableCell>
                  <TableCell>{row.lastTrackNumber}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>
      )}
      {trackNumbers.length > 0 && !loading && results.length === 0 && !error && (
        <Alert severity="info" sx={{ mt: 2 }}>
          Aucun résultat pour ces numéros de suivi.
        </Alert>
      )}
    </Box>
  );
}