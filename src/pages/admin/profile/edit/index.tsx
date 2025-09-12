import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  Typography,
  Radio,
  RadioGroup,
  FormControlLabel,
  TextField,
  Chip,
  Divider,
  IconButton,
  Paper,
  useTheme,
} from "@mui/material";
import Button from "@components/button";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import PrimaryInput from "@components/text_input/sub_components/primary_input";
import { useForm, Controller } from "react-hook-form";
import useTranslate from "@hooks/use_translate";

// Prépare le terrain pour l'API
const fetchProfileData = async () => {
  // TODO: Remplacer par l'appel API réel
  return {
    firstName: "John Doe",
    jobTitle: "",
    gender: "male",
    companyName: "John Doe",
    email: "salahoudineayoubi@gmail.com",
    emailVerified: true,
    mainProducts: ["", "", ""],
    theme: "A",
  };
};

const EditProfilePopup = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
  const theme = useTheme();
  const t = useTranslate();
  const [verifyOpen, setVerifyOpen] = useState(false);
  const { control, setValue, watch } = useForm({
    defaultValues: {
      firstName: "",
      jobTitle: "",
      gender: "",
      companyName: "",
      email: "",
      mainProducts: ["", "", ""],
      theme: "A",
    },
  });

  React.useEffect(() => {
    if (open) {
      fetchProfileData().then(data => {
        setValue("firstName", data.firstName);
        setValue("jobTitle", data.jobTitle);
        setValue("gender", data.gender);
        setValue("companyName", data.companyName);
        setValue("email", data.email);
        setValue("mainProducts", data.mainProducts);
        setValue("theme", data.theme);
      });
    }
  }, [open, setValue]);

  const mainProducts = watch("mainProducts");

  const handleSubmit = () => {
    // TODO: Envoyer les données modifiées à l'API
    setVerifyOpen(true);
  };

  return (
    <>
      <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
        <DialogTitle sx={{ fontWeight: 600, fontSize: 20 }}>
          {t.translate("basic_information", "Basic Information")}
          <Typography variant="body2" sx={{ ml: 1, color: "text.secondary", display: "inline" }}>
            {t.translate("let_suppliers_know", "Let suppliers know who you are")}
          </Typography>
        </DialogTitle>
        <DialogContent>
          <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
            <Box sx={{
              width: 80, height: 80, borderRadius: "50%",
              bgcolor: "#eee", mr: 3
            }} />
            {/* Avatar placeholder */}
          </Box>
          <Box sx={{ mb: 2 }}>
            <Controller
              name="theme"
              control={control}
              render={({ field }) => (
                <RadioGroup row {...field}>
                  <FormControlLabel value="A" control={<Radio />} label={t.translate("theme_a", "Theme A")} />
                  <FormControlLabel value="B" control={<Radio />} label={t.translate("theme_b", "Theme B")} />
                </RadioGroup>
              )}
            />
          </Box>
          <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
            <PrimaryInput
              name="firstName"
              control={control}
              label={t.translate("first_name", "First Name")}
              required
              placeholder={t.translate("first_name", "First Name")}
              fullWidth
            />
            <PrimaryInput
              name="jobTitle"
              control={control}
              label={t.translate("job_title", "Job Title")}
              placeholder={t.translate("job_title", "Job Title")}
              fullWidth
            />
          </Box>
          <Box sx={{ mb: 2 }}>
            <Typography sx={{ mb: 1 }}>{t.translate("gender", "Gender")}:</Typography>
            <Controller
              name="gender"
              control={control}
              render={({ field }) => (
                <RadioGroup row {...field}>
                  <FormControlLabel value="male" control={<Radio />} label={t.translate("male", "Male")} />
                  <FormControlLabel value="female" control={<Radio />} label={t.translate("female", "Female")} />
                </RadioGroup>
              )}
            />
          </Box>
          <PrimaryInput
            name="companyName"
            control={control}
            label={t.translate("company_name", "Company Name")}
            required
            placeholder={t.translate("company_name", "Company Name")}
            fullWidth
            sx={{ mb: 2 }}
          />
          <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
            <PrimaryInput
              name="email"
              control={control}
              label={t.translate("email", "Email")}
              required
              placeholder={t.translate("email", "Email")}
              fullWidth
              InputProps={{
                endAdornment: (
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Chip label={t.translate("verified", "Verified")} color="success" size="small" />
                    <Button size="small" sx={{ ml: 1 }}>{t.translate("change", "Change")}</Button>
                  </Box>
                ),
              }}
            />
          </Box>
          <Box sx={{ mb: 2 }}>
            <Typography>{t.translate("main_products", "Main Products")}:</Typography>
            <Box sx={{ display: "flex", gap: 1, mt: 1 }}>
              {mainProducts.map((prod: string, idx: number) => (
                <Controller
                  key={idx}
                  name={`mainProducts.${idx}`}
                  control={control}
                  render={({ field }) => (
                    <PrimaryInput
                      {...field}
                      control={control}
                      label={`${t.translate("product", "Product")} ${idx + 1}`}
                      placeholder={`${t.translate("product", "Product")} ${idx + 1}`}
                      size="small"
                      sx={{ width: 120 }}
                    />
                  )}
                />
              ))}
            </Box>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button
            variant="contained"
            color="warning"
            onClick={handleSubmit}
          >
            {t.translate("submit", "Submit")}
          </Button>
          <Button
            variant="outlined"
            sx={{
              color: theme.palette.mode === "dark" ? "#222" : undefined
            }}
            onClick={onClose}
          >
            {t.translate("cancel", "Cancel")}
          </Button>
        </DialogActions>
      </Dialog>
      {/* Second popup for identity verification */}
      <Dialog open={verifyOpen} onClose={() => setVerifyOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ bgcolor: "#FF3C00", color: "#fff", fontWeight: 600, fontSize: 18 }}>
          {t.translate("identity_verify", "Identity Verify")}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
            <InfoOutlinedIcon color="info" sx={{ mr: 1 }} />
            <Typography variant="body2">
              {t.translate("select_verify_method", "Please select a method to verify your identity:")}
            </Typography>
          </Box>
          <Divider sx={{ mb: 2 }} />
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2 }}>
            <Typography variant="body2">{t.translate("by_email_verification", "By Email Verification")}</Typography>
            <Button variant="contained" color="warning" size="small">{t.translate("verify_now", "Verify now")}</Button>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <Typography variant="body2">{t.translate("by_contact_customer_service", "By Contact Customer Service")}</Typography>
            <Button variant="contained" color="warning" size="small">{t.translate("verify_now", "Verify now")}</Button>
          </Box>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default EditProfilePopup;
