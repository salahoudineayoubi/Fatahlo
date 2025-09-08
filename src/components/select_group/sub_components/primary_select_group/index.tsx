import Checkbox from "@mui/material/Checkbox"
import Collapse from "@mui/material/Collapse"
import FormControl from "@mui/material/FormControl"
import FormControlLabel from "@mui/material/FormControlLabel"
import FormGroup from "@mui/material/FormGroup"
import FormHelperText from "@mui/material/FormHelperText"
import Stack from "@mui/material/Stack"
import TextField from "@mui/material/TextField"
import Typography from "@mui/material/Typography"
import { useMemo } from "react"
import type { Control, FieldPath, FieldValues } from "react-hook-form"
import { Controller } from "react-hook-form"
import { Trans } from "react-i18next"

import { PRIMARY } from "@constants/colors"
import useTranslate from "@hooks/use_translate"

import styles from "./styles"

export type SelectGroupProps<T extends FieldValues> = {
  title: string
  name: FieldPath<T>
  control: Control<T>
  options: SelectGroupItem[]
  required?: boolean
  disabled?: boolean
  other?: boolean
  type?: "primary" | "secondary"
}

type SelectGroupItem = { label: string; value: string }

export default function PrimarySelectGroupGroup<T extends FieldValues>({
  options,
  control,
  title,
  required,
  name,
  disabled,
  other
}: SelectGroupProps<T>) {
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
        defaultValue={[]}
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
            <FormGroup sx={styles.radioGroupContainer}>
              {formattedOptionsMemo.map((option) => (
                <FormControlLabel
                  key={option.value}
                  value={option.value}
                  label={
                    <Trans>
                      <Typography>{option.label}</Typography>
                    </Trans>
                  }
                  control={
                    <Checkbox
                      disabled={disabled}
                      checked={(
                        (field.value || []) as unknown as string[]
                      ).some((selectedValue) =>
                        selectedValue.startsWith(option.value)
                      )}
                      onChange={() => {
                        if (
                          ((field.value || []) as unknown as string[]).some(
                            (selectedValue) =>
                              selectedValue.startsWith(option.value)
                          )
                        ) {
                          field.onChange(
                            ((field.value || []) as unknown as string[]).filter(
                              (item: string) => !item.startsWith(option.value)
                            )
                          )
                        } else {
                          field.onChange([
                            ...(((field.value || []) as unknown as string[]) ||
                              []),
                            option.value
                          ])
                        }
                      }}
                    />
                  }
                  sx={{
                    ...styles.radioOption,
                    border: ((field.value || []) as unknown as string[]).some(
                      (selectedValue) => selectedValue.startsWith(option.value)
                    )
                      ? `2px solid ${PRIMARY}`
                      : "inherit"
                  }}
                />
              ))}

              <Collapse
                in={((field.value || []) as unknown as string[]).some(
                  (selectedValue) => selectedValue.startsWith("other+")
                )}
              >
                <TextField
                  fullWidth
                  placeholder={translate("enter")}
                  sx={styles.otherInput}
                  value={((field.value || []) as unknown as string[])
                    .find((selectedValue) => selectedValue.startsWith("other+"))
                    ?.replace("other+", "")}
                  onChange={(onChangeValue) => {
                    const resultArr = (
                      (field.value || []) as unknown as string[]
                    ).map((selectedValue) => {
                      if (selectedValue.startsWith("other+")) {
                        return "other+" + onChangeValue.target.value
                      }
                      return selectedValue
                    })

                    field.onChange(resultArr)
                  }}
                />
              </Collapse>
            </FormGroup>
          </>
        )}
      />
    </FormControl>
  )
}
