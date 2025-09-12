import React from "react";
import { Box, Typography, Card, Button, Divider, Link, useTheme, useMediaQuery, Dialog } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

import TTLogo from "@assets/images/payments/t.png";
import AddNewCardForm from "./add_new_card";

export default function CartesEtComptes() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [openAddCard, setOpenAddCard] = React.useState(false);

  // Définir les couleurs selon le mode
  const cardBg =
    theme.palette.mode === "dark"
      ? theme.palette.background.paper
      : "grey.50";
  const cardBorder =
    theme.palette.mode === "dark"
      ? `1px solid ${theme.palette.grey[800]}`
      : `1px solid ${theme.palette.grey[200]}`;

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
        Cartes et comptes
      </Typography>
      <Box
        sx={{
          display: isMobile ? "block" : "flex",
          gap: 3,
        }}
      >
        {/* Ajouter une nouvelle carte */}
        <Card
          sx={{
            flex: 1,
            minHeight: 180,
            bgcolor: cardBg,
            border: cardBorder,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 2,
            mb: isMobile ? 3 : 0,
          }}
        >
          <Button
            startIcon={<AddIcon />}
            sx={{ color: "text.primary", fontWeight: 500, fontSize: 16 }}
            onClick={() => setOpenAddCard(true)}
          >
            Ajouter une nouvelle carte
          </Button>
        </Card>
        {/* Wire transfer comptes */}
        <Card
          sx={{
            flex: 1,
            minHeight: 180,
            bgcolor: cardBg,
            border: cardBorder,
            borderRadius: 2,
            p: 3,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
            <Box
              component="img"
              src={TTLogo}
              alt="T/T"
              sx={{
                width: 40,
                height: 40,
                mr: 2,
                borderRadius: 1,
                bgcolor: theme.palette.mode === "dark" ? theme.palette.grey[900] : "grey.100",
                p: 0.5,
                objectFit: "contain",
                display: "flex",
                alignItems: "center",
              }}
            />
            <Typography sx={{ fontWeight: 700, fontSize: 18, mr: 2 }}>
              Wire transfer
            </Typography>
          </Box>
          <Box sx={{ mb: 2 }}>
            <Typography sx={{ fontSize: 15, mb: 0.5 }}>
              10606445928 <span style={{ cursor: "pointer" }}>{">"}</span>
            </Typography>
            <Typography sx={{ fontSize: 15 }}>
              1037232668548 <span style={{ cursor: "pointer" }}>{">"}</span>
            </Typography>
          </Box>
          <Divider sx={{ mb: 1 }} />
          <Box sx={{ display: "flex", gap: 2 }}>
            <Link href="#" underline="hover" sx={{ fontSize: 15 }}>
              Voir tous les comptes
            </Link>
            <Link href="#" underline="hover" sx={{ fontSize: 15 }}>
              Suivre mes virements
            </Link>
          </Box>
        </Card>
      </Box>
      {/* Dialog pour ajout de carte */}
      <Box>
        <Dialog open={openAddCard} onClose={() => setOpenAddCard(false)} maxWidth="sm" fullWidth>
          <AddNewCardForm
            open={openAddCard}
            onClose={() => setOpenAddCard(false)}
            onConfirm={() => setOpenAddCard(false)}
          />
        </Dialog>
      </Box>
    </Box>
  );
}
