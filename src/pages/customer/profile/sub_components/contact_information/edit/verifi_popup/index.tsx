import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  Box,
  Typography,
  IconButton,
  Button,
  Divider,
  Alert,
  useTheme,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import PrimaryInput from "@components/text_input/sub_components/primary_input";
import useTranslate from "@hooks/use_translate";
import { useForm } from "react-hook-form";
type VerifyFormFields = {
  email: string;
  code: string;
};

const ContactVerifyPopup = ({
  open,
  onClose,
  email = "sal***@gmail.com",
}: {
  open: boolean;
  onClose: () => void;
  email?: string;
}) => {
  const t = useTranslate();
  const theme = useTheme();
  const [code, setCode] = useState("");
  const { control } = useForm<VerifyFormFields>({
    defaultValues: {
      email,
      code: "",
    },
  });

  const handleVerify = () => {
    // TODO: Vérifier le code via l'API, puis fermer le popup
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogContent
        sx={{
          borderRadius: 3,
          p: 4,
          position: "relative",
        }}
      >
        <IconButton
          onClick={onClose}
          sx={{ position: "absolute", top: 16, right: 16 }}
        >
          <CloseIcon />
        </IconButton>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
          {t.translate("identity_verify", "Identity Verify")}
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
          <InfoOutlinedIcon color="info" sx={{ mr: 1 }} />
          <Typography variant="body2">
            {t.translate("protect_account", "To protect your account, please complete the verification.")}
          </Typography>
        </Box>
        <Divider sx={{ mb: 2 }} />
        <Box sx={{ mb: 2 }}>
          <Typography variant="body2" sx={{ mb: 1 }}>
            {t.translate("email_address", "Email address:")}
          </Typography>
          <Typography
            variant="body1"
            sx={{
              mb: 2,
              px: 2,
              py: 1.5,
              bgcolor: theme.palette.mode === "dark" ? theme.palette.grey[900] : "grey.100",
              borderRadius: 2,
              fontWeight: 500,
              color: theme.palette.mode === "dark" ? theme.palette.text.primary : "text.primary",
              fontSize: 16,
            }}
          >
            {email}
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <PrimaryInput
              name="code"
              control={control}
              value={code}
              onChange={e => setCode(e.target.value)}
              label={t.translate("verification_code", "Verification Code")}
              placeholder={t.translate("verification_code", "Verification Code")}
              size="medium"
              sx={{ flex: 1, ".MuiInputBase-input": { py: 2 } }}
            />
            <Button
              variant="contained"
              sx={{
                bgcolor: "#FF3C00",
                color: "#fff",
                fontWeight: 600,
                px: 3,
                py: 1.2,
                borderRadius: 2,
                fontSize: 15,
                boxShadow: 0,
                "&:hover": { bgcolor: "#e63a00" },
              }}
            >
              {t.translate("re_obtain_code", "Re-obtain code")}
            </Button>
          </Box>
        </Box>
        <Alert
          severity="success"
          sx={{ bgcolor: "#f6fff4", color: "#388e3c", fontSize: 13, mb: 2 }}
        >
          {t.translate(
            "verification_code_sent",
            "A verification code has been sent to your email and remains valid for 30 minutes. Please do not reveal this code to others."
          )}
        </Alert>
        <Typography variant="body2" sx={{ mb: 2 }}>
          {t.translate("code_not_received", "Code not received?")}{" "}
          <Button variant="text" size="small" sx={{ color: "#1976d2", textTransform: "none", p: 0 }}>
            {t.translate("click_here", "Click here.")}
          </Button>
        </Typography>
        <Button
          variant="contained"
          fullWidth
          sx={{
            bgcolor: "#FF3C00",
            color: "#fff",
            mt: 3,
            py: 1.5,
            fontWeight: 600,
            fontSize: "1rem",
          }}
          onClick={handleVerify}
        >
          {t.translate("verify", "Verify")}
        </Button>
      </DialogContent>
    </Dialog>
  );
};
export default ContactVerifyPopup;
