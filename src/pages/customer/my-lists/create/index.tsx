import React, { useState } from "react";
import {
  Box,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useForm, Controller } from "react-hook-form";
import PrimaryInput from "@components/text_input/sub_components/primary_input";
import useTranslate from "@hooks/use_translate";

type FormValues = {
  name: string;
};

export default function CreateListModal({
  open,
  onClose,
  onCreate,
}: {
  open: boolean;
  onClose: () => void;
  onCreate: (name: string) => void;
}) {
  const t = useTranslate();
  const maxLen = 20;
  const { control, handleSubmit, reset, watch } = useForm<FormValues>({
    defaultValues: { name: "" },
  });
  const name = watch("name");

  const handleCreate = handleSubmit((data) => {
    if (data.name.trim()) {
      onCreate(data.name.trim());
      reset();
      onClose();
    }
  });

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle sx={{ pb: 0, fontWeight: 700 }}>
        {t.translate("add_new_list", "Ajouter une nouvelle liste")}
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{ position: "absolute", right: 12, top: 12 }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent sx={{ pt: 2 }}>
        <PrimaryInput<FormValues>
          name="name"
          control={control}
          placeholder={t.translate("list_name_placeholder", "Nom d'entrée")}
          fullWidth
          autoFocus
          inputProps={{ maxLength: maxLen }}
          TextRight={
            <Typography variant="caption" color="text.secondary">
              {name?.length || 0}/{maxLen}
            </Typography>
          }
        />
      </DialogContent>
      <DialogActions sx={{ justifyContent: "center", pb: 2 }}>
        <Button
          variant="outlined"
          onClick={() => {
            reset();
            onClose();
          }}
          sx={{ borderRadius: 999, px: 4 }}
        >
          {t.translate("cancel", "Annuler")}
        </Button>
        <Button
          variant="contained"
          onClick={handleCreate}
          sx={{ borderRadius: 999, px: 4 }}
          disabled={!name?.trim()}
        >
          {t.translate("save", "Économisez")}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
