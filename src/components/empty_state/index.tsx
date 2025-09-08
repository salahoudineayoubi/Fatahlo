import React from "react";
import { Box, Typography } from "@mui/material";
import useTranslate from "@hooks/use_translate";
// Import de l'image depuis assets
import emptyImage from "@assets/images/avatar/emti.png";

interface EmptyStateProps {
  message?: string;
  title?: string;
  description?: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({ message, title, description }) => {
  const t = useTranslate();
  return (
    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", py: 8 }}>
      {/* Remplacement de l'icône par l'image */}
      <img src={emptyImage} alt="empty" style={{ width: 120, height: 120, marginBottom: 8, opacity: 0.7 }} />
      <Typography sx={(theme) => ({ color: theme.palette.text.primary, fontWeight: 500, fontSize: 22 })}>
        {title ?? message ?? t.translate("empty_state_nothing_found", "Nothing found")}
      </Typography>
      {description && (
        <Typography sx={(theme) => ({ color: theme.palette.text.secondary, fontSize: 16, mt: 1, textAlign: "center" })}>
          {description}
        </Typography>
      )}
    </Box>
  );
};

export default EmptyState;