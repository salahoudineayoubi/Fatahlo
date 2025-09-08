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
import type { Control, FieldValues } from "react-hook-form"
import { Controller } from "react-hook-form"
import { Trans } from "react-i18next"

import type { SelectGroupProps } from "@components/select_group/sub_components/primary_select_group"
import useTranslate from "@hooks/use_translate"

import styles from "./styles"

export default function SecondarySelectGroupGroup<T extends FieldValues>({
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
        ? [...options, { label: translate("other"), value: "other" }]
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
            <Stack alignItems={"center"} pb={2}>
              <Typography
                color={!!error ? "error" : "inherit"}
                sx={{
                  fontWeight: "bold"
                }}
              >
                {title} {requiredText}
              </Typography>
              <FormHelperText error={!!error}>
                {error ? `* ${error?.message}` : ""}
              </FormHelperText>
            </Stack>
            <FormGroup sx={styles.selectGroupContainer}>
              {formattedOptionsMemo.map((option) => (
                <FormControlLabel
                  sx={styles.selectOption}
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
                      ).includes(option.value)}
                      onChange={() => {
                        if (
                          ((field.value || []) as unknown as string[]).includes(
                            option.value
                          )
                        ) {
                          field.onChange(
                            ((field.value || []) as unknown as string[]).filter(
                              (item: string) => item !== option.value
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
                />
              ))}

              <Collapse
                in={((field.value || []) as unknown as string[]).includes(
                  "other"
                )}
              >
                <TextField
                  fullWidth
                  disabled={disabled}
                  placeholder={translate("enter")}
                  sx={styles.otherInput}
                />
              </Collapse>
            </FormGroup>
          </>
        )}
      />
    </FormControl>
  )
}
