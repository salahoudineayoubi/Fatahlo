import React from "react";
import { Control, FieldValues, FieldPath } from "react-hook-form";
import SelectInput from "@components/text_input/sub_components/select_input";
import { MenuItem, Typography } from "@mui/material";

const imageFormats = [
  { label: "PNG", value: "png" },
  { label: "JPG", value: "jpg" },
  { label: "SVG", value: "svg" },
];

interface ImageFormatSelectProps<T extends FieldValues = FieldValues> {
  control: Control<T>;
  name?: FieldPath<T>;
  label?: string;
  t: any;
}

export default function ImageFormatSelect<T extends FieldValues = FieldValues>({
  control,
  name = "imageFormat" as FieldPath<T>,
  label = "Uploaded image format",
  t,
}: ImageFormatSelectProps<T>) {
  return (
    <>
      <SelectInput
        name={name}
        control={control}
        label={t?.translate("uploaded_image_format", label)}
        placeholder={t?.translate("uploaded_image_format", "Select format")}
        fullWidth
      >
        {imageFormats.map(opt => (
          <MenuItem key={opt.value} value={opt.value}>
            {opt.label}
          </MenuItem>
        ))}
      </SelectInput>
      <Typography
        variant="caption"
        sx={{ color: "#888", mt: -2, mb: 2, display: "block" }}
      >
        {t?.translate("image_format_hint", '"svg" image will not be converted.')}
      </Typography>
    </>
  );
}