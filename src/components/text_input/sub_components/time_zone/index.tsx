import React from "react";
import { Control, FieldValues, FieldPath } from "react-hook-form";
import SelectInput from "@components/text_input/sub_components/select_input";
import { MenuItem } from "@mui/material";

const timezones = [
  { label: "(GMT+02:00) Istanbul", value: "Europe/Istanbul" },
  { label: "(GMT+01:00) Paris", value: "Europe/Paris" },
  { label: "(GMT+00:00) London", value: "Europe/London" },
  { label: "(GMT-05:00) New York", value: "America/New_York" },
  { label: "(GMT+03:00) Nairobi", value: "Africa/Nairobi" },
  { label: "(GMT+08:00) Beijing", value: "Asia/Shanghai" },
];

interface TimezoneSelectProps<T extends FieldValues = FieldValues> {
  control: Control<T>;
  name?: FieldPath<T>;
  label?: string;
  t: any;
}

export default function TimezoneSelect<T extends FieldValues = FieldValues>({
  control,
  name = "timezone" as FieldPath<T>,
  label = "System Timezone",
  t,
}: TimezoneSelectProps<T>) {
  return (
    <SelectInput
      name={name}
      control={control}
      label={t?.translate("system_timezone", label)}
      placeholder={t?.translate("system_timezone", "Select timezone")}
      fullWidth
    >
      {timezones.map((opt) => (
        <MenuItem key={opt.value} value={opt.value}>
          {opt.label}
        </MenuItem>
      ))}
    </SelectInput>
  );
}
        