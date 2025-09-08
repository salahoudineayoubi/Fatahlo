import React from 'react';
import {
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  useTheme,
} from '@mui/material';
import { Controller, Control } from 'react-hook-form';

interface SelectInputProps {
  name: string;
  control: Control<any>;
  label?: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  multiple?: boolean;
  children: React.ReactNode;
}

export default function SelectInput({
  name,
  control,
  label,
  placeholder,
  required = false,
  disabled = false,
  fullWidth = false,
  multiple = false,
  children,
}: SelectInputProps) {
  const theme = useTheme();
  const labelId = `${name}-label`;

  return (
    <Box sx={{ width: fullWidth ? '100%' : 'auto' }}>
      <Controller
        name={name}
        control={control}
        rules={{ required: required ? 'This field is required' : false }}
        render={({ field: { onChange, value }, fieldState: { error } }) => (
          <FormControl
            fullWidth={fullWidth}
            error={!!error}
            disabled={disabled}
            size="small"
            variant="outlined"
            sx={{
              minWidth: 160,
              borderRadius: 2,
              bgcolor: 'background.paper',
            }}
          >
            {label && (
              <InputLabel id={labelId} required={required}>
                {label}
              </InputLabel>
            )}
            <Select
              labelId={label ? labelId : undefined}
              value={value ?? (multiple ? [] : '')}
              onChange={onChange}
              displayEmpty
              label={label}
              multiple={multiple}
              sx={{
                borderRadius: 2,
                '& .MuiSelect-select': {
                  padding: '10px 14px',
                },
              }}
              MenuProps={{
                PaperProps: {
                  sx: {
                    borderRadius: 2,
                    mt: 1,
                    bgcolor: theme.palette.background.paper,
                    boxShadow: 3,
                  },
                },
              }}
              renderValue={
                multiple
                  ? (selected) =>
                      Array.isArray(selected)
                        ? selected.map((v) => String(v)).join(", ")
                        : ""
                  : undefined
              }
            >
              {placeholder && !multiple && (
                <MenuItem value="" disabled>
                  {placeholder}
                </MenuItem>
              )}
              {children}
            </Select>
            {error && <FormHelperText>{error.message}</FormHelperText>}
          </FormControl>
        )}
      />
    </Box>
  );
}
