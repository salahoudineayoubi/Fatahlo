import React, { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Avatar,
  Chip,
  Divider,
  Button,
  useTheme,
  Link,
} from "@mui/material";
import FlagIcon from "@mui/icons-material/Flag";
import useTranslate from "@hooks/use_translate";
import ContactInformation from "./sub_components/contact_information";
import CompanyInformation from "./sub_components/company_Information";
import SourcingInformation from "./sub_components/sourcing_Information";
import LoadingScreen from "@components/loading_screen";
import EditProfilePopup from "./edit";

// TODO: Remplacer par les données de l'API
const user = {
  name: "Johhn Doe",
  country: { code: "CM", label: "Cameroon", flag: "🇨🇲" },
  email: "johndoe@gmail.com",
  emailVerified: true,
  joined: "2025",
  mainProducts: "",
  profileLink: "#",
};

const ProfilePage = () => {
  const theme = useTheme();
  const t = useTranslate();
  const chipBg =
    theme.palette.mode === "light"
      ? theme.palette.background.paper
      : theme.palette.primary.dark;
  const chipColor =
    theme.palette.mode === "light"
      ? theme.palette.text.primary
      : theme.palette.primary.contrastText;

  const loading = false; // à remplacer par ton état de chargement réel
  const [editOpen, setEditOpen] = useState(false);

  return (
    <LoadingScreen loading={loading}>
      <Box
        sx={{
          p: { xs: 1, sm: 2, md: 3 },
          maxWidth: 900,
          mx: "auto",
        }}
      >
        <Typography
          variant="h4"
          sx={{
            mb: 3,
            color: theme.palette.text.primary, 
          }}
        >
          {t.translate("customer_profile_title", "Customer Profile")}
        </Typography>
        <Paper
          sx={{
            p: { xs: 1.5, sm: 2, md: 3 },
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: { xs: "flex-start", sm: "center" },
            mb: 2,
          }}
        >
          <Avatar sx={{ width: 80, height: 80, mr: { sm: 3, xs: 0 }, mb: { xs: 2, sm: 0 } }} />
          <Box sx={{ flex: 1 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap" }}>
              <Typography variant="h5" fontWeight={600}>
                {user.name}
              </Typography>
              <Chip
                icon={<FlagIcon />}
                label={user.country.code}
                size="small"
                sx={{
                  bgcolor: chipBg,
                  color: chipColor,
                  border: `1px solid ${theme.palette.divider}`,
                }}
              />
              <Typography variant="body2">{user.country.flag}</Typography>
            </Box>
            <Typography
              variant="body2"
              sx={{ mt: 0.5, color: theme.palette.text.secondary }}
            >
              at{" "}
              <Link
                href={user.profileLink}
                color="primary"
                underline="none"
              >
                {user.name}
              </Link>
            </Typography>
            <Typography
              variant="body2"
              sx={{ mt: 0.5, color: theme.palette.text.secondary }}
            >
              Email {user.email} :{" "}
              <Typography component="span" sx={{ color: "green", fontWeight: 600, display: "inline" }}>
                [Verified]
              </Typography>
            </Typography>
          </Box>
          <Box sx={{ minWidth: { xs: "100%", sm: 220 }, textAlign: { xs: "left", sm: "right" }, mt: { xs: 2, sm: 0 } }}>
            <Typography variant="body2">
              Joined KolayExpress in {user.joined}
            </Typography>
            <Typography variant="body2">
              Main Products are{" "}
              {user.mainProducts || (
                <Typography component="span" sx={{ color: "#888", display: "inline" }}>-</Typography>
              )}
            </Typography>
            <Box sx={{ mt: 1 }}>
              <Button
                size="small"
                variant="outlined"
                color="primary"
                sx={{ mr: 1 }}
              >
                See What Others See
              </Button>
              <Button
                size="small"
                variant="text"
                sx={{ ml: 1 }}
                onClick={() => setEditOpen(true)}
              >
                Edit
              </Button>
            </Box>
          </Box>
        </Paper>
        <Divider sx={{ mb: 2 }} />
        <ContactInformation />
        <CompanyInformation />
        <SourcingInformation />
        {/* Ici tu pourras afficher les autres sections du profil */}
        <EditProfilePopup open={editOpen} onClose={() => setEditOpen(false)} />
      </Box>
    </LoadingScreen>
  );
};

export default ProfilePage;