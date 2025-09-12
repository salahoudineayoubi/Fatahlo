import React, { useEffect, useState } from "react";
import { Box, Typography, Paper, IconButton, useTheme, Link } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import useTranslate from "@hooks/use_translate";

// Prépare le terrain pour l'API
const fetchSourcingInfo = async () => {
  // TODO: Remplacer par l'appel API réel
  return {
    annualVolume: "",
    sourcingPurpose: "",
    sourcingFrequency: "",
    supplierQualifications: "",
    industries: "",
  };
};

const SourcingInformation = () => {
  const theme = useTheme();
  const t = useTranslate();
  const [sourcing, setSourcing] = useState({
    annualVolume: "",
    sourcingPurpose: "",
    sourcingFrequency: "",
    supplierQualifications: "",
    industries: "",
  });

  useEffect(() => {
    // Appel API ici plus tard
    fetchSourcingInfo().then((data) => setSourcing(data));
  }, []);

  return (
    <Paper
      sx={{
        p: { xs: 1.5, sm: 2 },
        mb: 2,
        bgcolor: theme.palette.background.paper,
        boxShadow: "none",
        border: `1px solid ${theme.palette.divider}`,
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1 }}>
        <Typography variant="h6" sx={{ color: theme.palette.text.primary }}>
          {t.translate("sourcing_information", "Sourcing Information")}
        </Typography>
        <IconButton size="small" sx={{ color: theme.palette.primary.main }}>
          <EditIcon fontSize="small" />
          <Typography variant="body2" sx={{ ml: 0.5, fontWeight: 500 }}>
            {t.translate("edit", "Edit")}
          </Typography>
        </IconButton>
      </Box>
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        <Box>
          <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
            {t.translate("annual_purchasing_volume", "Annual Purchasing Volume")}:{" "}
            <Box component="span" sx={{ color: theme.palette.text.primary }}>
              {sourcing.annualVolume || t.translate("none", "None")}
            </Box>
          </Typography>
          <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mt: 1 }}>
            {t.translate("primary_sourcing_purpose", "Primary Sourcing Purpose")}:{" "}
            <Box component="span" sx={{ color: theme.palette.text.primary }}>
              {sourcing.sourcingPurpose || t.translate("none", "None")}
            </Box>
          </Typography>
          <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mt: 1 }}>
            {t.translate("average_sourcing_frequency", "Average Sourcing Frequency")}:{" "}
            <Box component="span" sx={{ color: theme.palette.text.primary }}>
              {sourcing.sourcingFrequency || t.translate("none", "None")}
            </Box>
          </Typography>
        </Box>
        <Box>
          <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
            {t.translate("preferred_supplier_qualifications", "Preferred Supplier Qualifications")}:{" "}
            <Box component="span" sx={{ color: theme.palette.text.primary }}>
              {sourcing.supplierQualifications || t.translate("none", "None")}
            </Box>
          </Typography>
          <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mt: 1 }}>
            {t.translate("preferred_industries", "Preferred Industries")}:{" "}
            <Box component="span" sx={{ color: theme.palette.text.primary }}>
              {sourcing.industries || t.translate("none", "None")}
            </Box>
          </Typography>
        </Box>
      </Box>
    </Paper>
  );
};

export default SourcingInformation;
