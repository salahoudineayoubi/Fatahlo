import React from "react";
import { Box, Typography } from "@mui/material";
import LoadingScreen from "@components/loading_screen";
import EmptyState from "@components/empty_state";
import useTranslate from "@hooks/use_translate";

export default function DropshippingCenterPage() {
  const t = useTranslate();
  // Prépare le terrain pour l'API
  const [loading, setLoading] = React.useState(false);
  // const [messages, setMessages] = React.useState([]);

  // React.useEffect(() => {
  //   setLoading(true);
  //   // fetch messages from API
  //   setLoading(false);
  // }, []);

  return (
    <LoadingScreen loading={loading}>
      <Box sx={{ p: 4 }}>
        <Typography variant="h5" fontWeight={700} sx={{ mb: 2 }}>
          {t.translate("dropshipping_center_chat", "Dropshipping Center ")}
        </Typography>
        <EmptyState
        //   title={t.translate("no_message", "Aucun message")}
        />
        {/* Affichage des messages ici plus tard */}
      </Box>
    </LoadingScreen>
  );
}
