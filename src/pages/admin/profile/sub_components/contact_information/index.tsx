import React, { useEffect, useState } from "react";
import { Box, Typography, Paper, Link, useTheme, IconButton } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import useTranslate from "@hooks/use_translate";
import ContactEditPopup from "./edit";
import ContactVerifyPopup from "./edit/verifi_popup";

// Prépare le terrain pour l'API
const fetchContactInfo = async () => {
  // TODO: Remplacer par l'appel API réel
  return {
    email: "jondoe@gmail.com",
    emailVerified: true,
    altEmail: "",
    socialLinks: "",
    fax: "",
    telephone: "",
    mobile: "",
  };
};

const ContactInformation = () => {
  const theme = useTheme();
  const t = useTranslate();
  const [contact, setContact] = useState({
    email: "",
    emailVerified: false,
    altEmail: "",
    socialLinks: "",
    fax: "",
    telephone: "",
    mobile: "",
  });
  const [editOpen, setEditOpen] = useState(false);
  const [verifyOpen, setVerifyOpen] = useState(false);

  useEffect(() => {
    // Appel API ici plus tard
    fetchContactInfo().then((data) => setContact(data));
  }, []);

  // Quand on clique sur Edit, on affiche d'abord le popup de vérification
  const handleEditClick = () => {
    setVerifyOpen(true);
  };

  // Quand la vérification est terminée, on affiche le formulaire d'édition
  const handleVerifyClose = () => {
    setVerifyOpen(false);
    setEditOpen(true);
  };

  // Quand le formulaire d'édition est soumis ou fermé
  const handleEditClose = () => {
    setEditOpen(false);
    // TODO: Rafraîchir les données du profil via l'API si besoin
  };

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
          {t.translate("contact_information", "Contact Information")}
        </Typography>
        <IconButton size="small" sx={{ color: theme.palette.primary.main }} onClick={handleEditClick}>
          <EditIcon fontSize="small" />
          <Typography variant="body2" sx={{ ml: 0.5, fontWeight: 500 }}>
            {t.translate("edit", "Edit")}
          </Typography>
        </IconButton>
      </Box>
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
        <Box>
          <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
            {t.translate("email", "Email")}:
            <Box component="span" sx={{ ml: 1, color: theme.palette.text.primary }}>
              {contact.email}
            </Box>
            {contact.emailVerified && (
              <Box component="span" sx={{ ml: 1, color: "green", fontWeight: 600 }}>
                [{t.translate("verified", "Verified")}]
              </Box>
            )}
          </Typography>
          <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mt: 1 }}>
            {t.translate("alt_email", "Alternative Email")}:{" "}
            <Box component="span" sx={{ color: theme.palette.text.primary }}>
              {contact.altEmail || t.translate("none", "None")}
            </Box>
          </Typography>
          <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mt: 1 }}>
            {t.translate("social_links", "Social Links")}:{" "}
            <Box component="span" sx={{ color: theme.palette.text.primary }}>
              {contact.socialLinks || t.translate("none", "None")}
            </Box>
          </Typography>
        </Box>
        <Box>
          <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
            {t.translate("fax", "Fax")}:{" "}
            <Box component="span" sx={{ color: theme.palette.text.primary }}>
              {contact.fax || t.translate("none", "None")}
            </Box>
          </Typography>
          <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mt: 1 }}>
            {t.translate("telephone", "Telephone")}:{" "}
            <Box component="span" sx={{ color: theme.palette.text.primary }}>
              {contact.telephone || t.translate("none", "None")}
            </Box>
          </Typography>
          <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mt: 1 }}>
            {t.translate("mobile", "Mobile")}:{" "}
            <Box component="span" sx={{ color: theme.palette.text.primary }}>
              {contact.mobile || t.translate("none", "None")}
            </Box>
          </Typography>
        </Box>
      </Box>
      <ContactVerifyPopup open={verifyOpen} onClose={handleVerifyClose} email={contact.email} />
      <ContactEditPopup open={editOpen} onClose={handleEditClose} email={contact.email} />
    </Paper>
  );
};

export default ContactInformation;
