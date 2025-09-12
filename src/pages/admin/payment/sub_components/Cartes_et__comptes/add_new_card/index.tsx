import React from "react";
import {
  Box,
  Typography,
  Stack,
  IconButton,
  InputAdornment,
  MenuItem,
  TextField,
  Dialog,
  DialogContent,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import Button from "@components/button";
import { useForm } from "react-hook-form";
import PrimaryInput from "@components/text_input/sub_components/primary_input";
import SelectInput from "@components/text_input/sub_components/select_input";
import VisaLogo from "@assets/images/payments/visa.png";
import MasterCardLogo from "@assets/images/payments/master.png";
import AmexLogo from "@assets/images/payments/amex.png";
import DiscoverLogo from "@assets/images/payments/discover.png";
import JCBLogo from "@assets/images/payments/jcb.png";
import UnionPayLogo from "@assets/images/payments/union.png";
import DinersLogo from "@assets/images/payments/diner.png";
import MaestroLogo from "@assets/images/payments/maestro.png";
import useTranslate from "@hooks/use_translate";

type FormValues = {
  cardNumber: string;
  firstName: string;
  lastName: string;
  month: string;
  year: string;
  cvv: string;
};

const months = Array.from({ length: 12 }, (_, i) => ({
  label: (i + 1).toString().padStart(2, "0"),
  value: (i + 1).toString().padStart(2, "0"),
}));
const years = Array.from({ length: 15 }, (_, i) => ({
  label: (new Date().getFullYear() + i).toString(),
  value: (new Date().getFullYear() + i).toString(),
}));

export default function AddNewCardModal({
  open,
  onClose,
  onConfirm,
}: {
  open: boolean;
  onClose: () => void;
  onConfirm: (data: FormValues) => void;
}) {
  const { control, handleSubmit, reset } = useForm<FormValues>({
    defaultValues: {
      cardNumber: "",
      firstName: "",
      lastName: "",
      month: "",
      year: "",
      cvv: "",
    },
  });

  const [showCvv, setShowCvv] = React.useState(false);

  const handleConfirm = handleSubmit((data) => {
    onConfirm(data);
    reset();
    onClose();
  });

  return (
  
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogContent
        sx={{
          borderRadius: 3,
          p: 4,
          position: "relative",
        }}
      >
        {/* Bouton fermer */}
        <IconButton
          onClick={onClose}
          sx={{ position: "absolute", top: 16, right: 16 }}
        >
          <CloseIcon />
        </IconButton>

        {/* Titre */}
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
          Ajouter une nouvelle carte
        </Typography>

        {/* Logos */}
        <Stack direction="row" spacing={1} mb={3}>
          {[VisaLogo, MasterCardLogo, AmexLogo, DiscoverLogo, JCBLogo, UnionPayLogo, DinersLogo, MaestroLogo].map(
            (logo, idx) => (
              <Box key={idx} component="img" src={logo} alt="logo" sx={{ height: 22 }} />
            )
          )}
        </Stack>

        {/* Form */}
        <Stack spacing={2}>
          <PrimaryInput<FormValues>
            name="cardNumber"
            control={control}
            placeholder="Numéro de carte"
            required
            fullWidth
          />

          <Stack direction="row" spacing={2}>
            <PrimaryInput<FormValues>
              name="firstName"
              control={control}
              placeholder="Prénom"
              required
              fullWidth
            />
            <PrimaryInput<FormValues>
              name="lastName"
              control={control}
              placeholder="Nom"
              required
              fullWidth
            />
          </Stack>

          <Stack direction="row" spacing={2} alignItems="flex-end">
            <SelectInput
              name="month"
              control={control}
              placeholder="Mois"
              required
              fullWidth
            >
              {months.map((m) => (
                <MenuItem key={m.value} value={m.value}>
                  {m.label}
                </MenuItem>
              ))}
            </SelectInput>
            <SelectInput
              name="year"
              control={control}
              placeholder="Année"
              required
              fullWidth
            >
              {years.map((y) => (
                <MenuItem key={y.value} value={y.value}>
                  {y.label}
                </MenuItem>
              ))}
            </SelectInput>
            <TextField
              label="CVV/CVC"
              required
              fullWidth
              type={showCvv ? "text" : "password"}
              variant="outlined"
              size="small"
              sx={{ minWidth: 120 }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowCvv((v) => !v)}
                      edge="end"
                      size="small"
                    >
                      {showCvv ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
          </Stack>

          <Button
            variant="contained"
            onClick={handleConfirm}
            fullWidth
            sx={{
              mt: 3,
              py: 1.5,
              fontWeight: 600,
              fontSize: "1rem",
            //   borderRadius: "30px",
       
            }}
          >
            Confirmez
          </Button>
        </Stack>
      </DialogContent>
    </Dialog>
  );
}
