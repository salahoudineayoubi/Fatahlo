import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  Box,
  useTheme,
  Typography,
} from "@mui/material";
import PrimaryInput from "@components/text_input/sub_components/primary_input";
import Button from "@components/button";
import useTranslate from "@hooks/use_translate";
import { useForm } from "react-hook-form";
import ContactVerifyPopup from "./verifi_popup";
import LoadingScreen from "@components/loading_screen";
import PhoneInput from "@components/text_input/sub_components/phone_input";
import FacebookIcon from "@assets/svg_icons/facebok.png";
import WhatsappIcon from "@assets/svg_icons//w.png";
type ContactFormFields = {
  email: string;
  altEmail: string;
  whatsapp: string;
  facebook: string;
  fax: string;
  mediaSocial: string;
};
const ContactInfoEditPopup = ({
  open,
  onClose,
  email = "sal***@gmail.com",
}: {
  open: boolean;
  onClose: () => void;
  email?: string;
}) => {
  const theme = useTheme();
  const t = useTranslate();
  const { control } = useForm<ContactFormFields>({
    defaultValues: {
      email,
      altEmail: "",
      whatsapp: "",
      facebook: "",
      fax: "",
      mediaSocial: "",
    },
  });
  const [verifyOpen, setVerifyOpen] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const handleEditSubmit = () => {
    setLoading(true);
    // TODO: Envoyer les nouvelles infos à l'API
    setTimeout(() => {
      setLoading(false);
      setVerifyOpen(false); 
      onClose(); // Ferme le formulaire d'édition
    }, 1200);
  };

  const handleVerifyClose = () => {
    // Après vérification, ferme le popup et le formulaire
    setVerifyOpen(false);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onClose();
    }, 1200);
  };

  return (
    <>
      <LoadingScreen loading={loading}>
        <></>
      </LoadingScreen>
      <ContactVerifyPopup
        open={verifyOpen}
        onClose={() => setVerifyOpen(false)}
        email={email}
      />
      <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 600, fontSize: 18 }}>
          {t.translate("edit_contact_information", "Edit Contact Information")}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ mb: 2 }}>
            <PrimaryInput
              name="email"
              control={control}
              label={t.translate("email", "Email")}
              placeholder={t.translate("email", "Email")}
              fullWidth
              sx={{ mb: 2 }}
            />
            <PrimaryInput
              name="altEmail"
              control={control}
              label={t.translate("alt_email", "Alternative Email")}
              placeholder={t.translate("alt_email", "Alternative Email")}
              fullWidth
              sx={{ mb: 2 }}
            />
            {/* Media Social Links Section */}
            <Box sx={{ bgcolor: theme.palette.background.paper, p: 2, borderRadius: 2, mb: 2 }}>
              <Typography sx={{ fontWeight: 500, mb: 2 }}>
                {t.translate("social_links", "Social Links")}:
              </Typography>
              <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                {/* Image Facebook sans background, bien agrandie */}
                <Box
                  sx={{
                    width: "4rem",
                    height: "4rem",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mr: 2,
                  }}
                >
                  <img src={FacebookIcon} alt="Facebook" style={{ width: "3rem", height: "3rem" }} />
                </Box>
                <PrimaryInput
                  name="facebook"
                  control={control}
                  label="Facebook"
                  placeholder={t.translate("facebook_link", "Facebook Link")}
                  fullWidth
                />
              </Box>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                {/* Image WhatsApp sans background, bien agrandie */}
                <Box
                  sx={{
                    width: "4rem",
                    height: "4rem",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mr: 2,
                  }}
                >
                  <img src={WhatsappIcon} alt="WhatsApp" style={{ width: "3rem", height: "3rem" }} />
                </Box>
                <PhoneInput
                  name="whatsapp"
                  control={control}
                  label="WhatsApp"
                  placeholder={t.translate("whatsapp_number", "WhatsApp Number")}
                  fullWidth
                />
              </Box>
            </Box>
            <PrimaryInput
              name="fax"
              control={control}
              label={t.translate("fax", "Fax")}
              placeholder={t.translate("fax", "Fax")}
              fullWidth
              sx={{ mb: 2 }}
            />
          </Box>
          <Button
            variant="contained"
            fullWidth
            sx={{
              bgcolor: "#FF3C00",
            }}
            onClick={handleEditSubmit}
          >
            {t.translate("save", "Save")}
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
};
export default ContactInfoEditPopup;

