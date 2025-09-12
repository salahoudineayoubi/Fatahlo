import React from "react";
import { Box, Typography, Paper, Link, useTheme, IconButton } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import useTranslate from "@hooks/use_translate";

const company = {
  name: "John Doe",
  yearEstablished: "",
  website: "",
  businessType: "",
  employees: "",
  taxInfo: "",
  platforms: "",
  mainProducts: "",
  registeredAddress: "CM",
  operationalAddress: "",
  aboutUs: "",
};

const CompanyInformation = () => {
  const theme = useTheme();
  const t = useTranslate();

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
          {t.translate("company_information", "Company Information")}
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
            {t.translate("company_name", "Company Name")}:{" "}
            <Box component="span" sx={{ color: theme.palette.text.primary }}>
              {company.name}
            </Box>
          </Typography>
          <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mt: 1 }}>
            {t.translate("year_established", "Year Established")}:{" "}
            <Box component="span" sx={{ color: theme.palette.text.primary }}>
              {company.yearEstablished || t.translate("none", "None")}
            </Box>
          </Typography>
          <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mt: 1 }}>
            {t.translate("official_website", "Official Website")}:{" "}
            <Box component="span" sx={{ color: theme.palette.text.primary }}>
              {company.website || t.translate("none", "None")}
            </Box>
          </Typography>
          <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mt: 1 }}>
            {t.translate("business_type", "Business Type")}:{" "}
            <Box component="span" sx={{ color: theme.palette.text.primary }}>
              {company.businessType || t.translate("none", "None")}
            </Box>
          </Typography>
          <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mt: 1 }}>
            {t.translate("employees", "Total Number of Employees")}:{" "}
            <Box component="span" sx={{ color: theme.palette.text.primary }}>
              {company.employees || t.translate("none", "None")}
            </Box>
          </Typography>
          <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mt: 1 }}>
            {t.translate("tax_information", "Tax information")}:{" "}
            <Link href="#" color="primary" underline="hover">
              {t.translate("view", "View")}
            </Link>
          </Typography>
        </Box>
        <Box>
          <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
            {t.translate("platforms_for_selling", "Platforms for Selling")}:{" "}
            <Box component="span" sx={{ color: theme.palette.text.primary }}>
              {company.platforms || t.translate("none", "None")}
            </Box>
          </Typography>
          <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mt: 1 }}>
            {t.translate("main_products", "Main Products")}:{" "}
            <Box component="span" sx={{ color: theme.palette.text.primary }}>
              {company.mainProducts || t.translate("none", "None")}
            </Box>
          </Typography>
          <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mt: 1 }}>
            {t.translate("registered_address", "Registered Address")}:{" "}
            <Box component="span" sx={{ color: theme.palette.text.primary }}>
              {company.registeredAddress || t.translate("none", "None")}
            </Box>
          </Typography>
          <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mt: 1 }}>
            {t.translate("operational_address", "Operational Address")}:{" "}
            <Box component="span" sx={{ color: theme.palette.text.primary }}>
              {company.operationalAddress || t.translate("none", "None")}
            </Box>
          </Typography>
          <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mt: 1 }}>
            {t.translate("about_us", "About Us")}:{" "}
            <Box component="span" sx={{ color: theme.palette.text.primary }}>
              {company.aboutUs || t.translate("none", "None")}
            </Box>
          </Typography>
        </Box>
      </Box>
    </Paper>
  );
};

export default CompanyInformation;
