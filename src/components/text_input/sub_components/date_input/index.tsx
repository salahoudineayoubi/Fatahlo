import React from "react";
import { Box, TextField } from "@mui/material";
import { Controller, Control } from "react-hook-form";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
interface DateInputProps {
  name: string;
  control: Control<any>;
  label?: string;
  required?: boolean;
  fullWidth?: boolean;
}
export default function DateInput({
  name,
  control,
  label = "Select date",
  required = false,
  fullWidth = false,
}: DateInputProps) {
  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Box sx={{ width: fullWidth ? "100%" : "auto" }}>
        <Controller
          name={name}
          control={control}
          rules={{ required: required ? "This field is required" : false }}
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <DatePicker
              label={label}
              value={value || null}
              onChange={(date) => onChange(date)}
              slotProps={{
                textField: {
                  fullWidth: fullWidth,
                  size: "small",
                  error: !!error,
                  helperText: error?.message,
                  variant: "outlined",
                },
              }}
            />
          )}
        />
      </Box>
    </LocalizationProvider>
  );
}
