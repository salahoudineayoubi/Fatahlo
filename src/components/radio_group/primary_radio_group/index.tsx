import Collapse from "@mui/material/Collapse"
import FormControl from "@mui/material/FormControl"
import FormControlLabel from "@mui/material/FormControlLabel"
import FormHelperText from "@mui/material/FormHelperText"
import Radio from "@mui/material/Radio"
import MUIRadioGroup from "@mui/material/RadioGroup"
import Stack from "@mui/material/Stack"
import TextField from "@mui/material/TextField"
import Typography from "@mui/material/Typography"
import { useMemo } from "react"
import { Control, Controller, FieldPath, FieldValues } from "react-hook-form"

import { PRIMARY } from "@constants/colors"
import useTranslate from "@hooks/use_translate"
import toString from "@utils/functions/to_string"

import styles from "./styles"

export type RadioGroupProps<T extends FieldValues> = {
  title: string
  name: FieldPath<T>
  control: Control<T>
  options: { label: string; value: string }[]
  required?: boolean
  disabled?: boolean
  other?: boolean
  type?: "primary" | "secondary"
}

export default function PrimaryRadioGroup<T extends FieldValues>({
  options,
  control,
  title,
  required,
  name,
  disabled,
  other
}: RadioGroupProps<T>) {
  const { translate } = useTranslate()

  const requiredText = useMemo(() => (required ? "*" : ""), [])

  const formattedOptionsMemo = useMemo(
    () =>
      other
        ? [...options, { label: translate("other"), value: "other+" }]
        : [...options],
    []
  )

  return (
    <FormControl component="fieldset" sx={styles.container}>
      <Controller<FieldValues>
        name={name.toString()}
        disabled={disabled}
        control={control as unknown as Control<FieldValues>}
        render={({ field, fieldState: { error } }) => (
          <>
            <Stack
              direction={"row"}
              alignItems={"center"}
              justifyContent={"space-between"}
            >
              <Typography
                color={!!error ? "error" : "inherit"}
                sx={{
                  py: 2,
                  fontWeight: "bold"
                }}
              >
                {title} {requiredText}
              </Typography>
              <FormHelperText error={!!error}>
                {error ? `* ${error?.message}` : ""}
              </FormHelperText>
            </Stack>
            <MUIRadioGroup {...field} sx={styles.radioGroupContainer}>
              {formattedOptionsMemo.map((option) => (
                <FormControlLabel
                  key={option.value}
                  value={option.value}
                  label={option.label}
                  control={<Radio />}
                  sx={{
                    ...styles.radioOption,
                    border: toString(field.value).startsWith(option.value)
                      ? `2px solid ${PRIMARY}`
                      : "inherit"
                  }}
                />
              ))}

              <Collapse
                in={(field.value as string | undefined)?.startsWith("other+")}
              >
                <TextField
                  fullWidth
                  placeholder={translate("enter")}
                  sx={styles.otherInput}
                  value={toString(field?.value)?.replace("other+", "")}
                  onChange={(onChangeValue) => {
                    field.onChange({
                      target: {
                        value: "other+" + toString(onChangeValue.target.value)
                      }
                    })
                  }}
                />
              </Collapse>
            </MUIRadioGroup>
          </>
        )}
      />
    </FormControl>
  )
}
