import React, { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  CircularProgress,
  Alert,
} from "@mui/material";
import { useMutation } from "@apollo/client";
import { CJ_WEBHOOK_SET } from "../../../api/apollo/endpoints/cj/products";

export default function CJDashboardPage() {
  const [webhookUrl, setWebhookUrl] = useState("");
  const [secret, setSecret] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [setWebhook, { loading }] = useMutation(CJ_WEBHOOK_SET, {
    onCompleted: (res) => {
      setMsg(res?.cjWebhookSet?.message || "Webhook configuré !");
      setError(null);
    },
    onError: (err) => {
      setError(err.message);
      setMsg(null);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);
    setError(null);
    setWebhook({
      variables: {
        input: {
          webhookUrl,
          secret,
        },
      },
    });
  };

  return (
    <Box sx={{ p: { xs: 2, sm: 4 }, width: "100%" }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 600 }}>
        Dashboard CJ - Configuration Webhook
      </Typography>
      <Paper sx={{ p: 3, maxWidth: 500 }}>
        <form onSubmit={handleSubmit}>
          <TextField
            label="Webhook URL"
            value={webhookUrl}
            onChange={e => setWebhookUrl(e.target.value)}
            required
            fullWidth
            sx={{ mb: 2 }}
          />
          <TextField
            label="Secret (optionnel)"
            value={secret}
            onChange={e => setSecret(e.target.value)}
            fullWidth
            sx={{ mb: 2 }}
          />
          <Button type="submit" variant="contained" disabled={loading}>
            {loading ? <CircularProgress size={20} /> : "Enregistrer"}
          </Button>
        </form>
        {msg && <Alert severity="success" sx={{ mt: 2 }}>{msg}</Alert>}
        {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
      </Paper>
    </Box>
  );
}