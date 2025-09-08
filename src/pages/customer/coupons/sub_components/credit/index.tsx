import React from "react";
import { Box, Typography, Table, TableHead, TableRow, TableCell, TableBody, Pagination, useTheme } from "@mui/material";
import useTranslate from "@hooks/use_translate";
import EmptyData from "@components/empty_data";
import Link from "@mui/material/Link"; // Utilise le Link natif MUI

export default function CreditInfo() {
  const t = useTranslate();
  const theme = useTheme();

  const termsText = String(t.translate("terms_and_conditions", "Conditions générales"));
  const historyText = t.translate("history", "Historique");
  const totalCreditText = t.translate("total_credit_balance", "Solde total du crédit");
  const noDataText = t.translate("no_data_now", "Aucune donnée pour l'instant.");

  return (
    <Box sx={{ width: "100%" }}>
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
        {totalCreditText}
      </Typography>
      <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
        0.00
      </Typography>
      <Typography sx={{ mb: 2 }}>
        1 crédit équivaut à 1 US${" "}
        <Link
          href="/customer/terms"
          underline="hover"
          sx={{ cursor: "pointer" }}
        >
          {termsText}
        </Link>
      </Typography>
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
        {typeof historyText === "string" ? historyText : "Historique"}
      </Typography>
      <Box sx={{
        bgcolor: theme.palette.mode === "dark" ? theme.palette.background.paper : "grey.50",
        borderRadius: 2,
        mb: 2
      }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 700 }}>Date (UTC-8)</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Statut</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Détails</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Montant</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow>
              <TableCell colSpan={4} align="center">
                <Typography color="text.secondary">
                  {typeof noDataText === "string" ? noDataText : "Aucune donnée pour l'instant."}
                </Typography>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </Box>
      <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 2 }}>
        <Pagination count={1} page={1} shape="rounded" />
      </Box>
    </Box>
  );
}

