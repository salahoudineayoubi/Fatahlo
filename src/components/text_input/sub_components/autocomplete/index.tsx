import Autocomplete from "@mui/material/Autocomplete"
import Box from "@mui/material/Box"
import FormHelperText from "@mui/material/FormHelperText"
import InputLabel from "@mui/material/InputLabel"
import TextField from "@mui/material/TextField"
import Typography from "@mui/material/Typography"
import { useId, useState } from "react"
import { Control, Controller, FieldValues } from "react-hook-form"

import { TextInputProps } from "@components/text_input/sub_components/primary_input"
import { INPUT_LABEL_BLUR, PRIMARY } from "@constants/colors"
import useTranslate from "@hooks/use_translate"
//import { playSound } from "@utils/functions/play_sound"
import { toArray } from "@utils/functions/to_array"

import styles from "./styles"

export default function AutoCompleteInput<T extends FieldValues, K = unknown>(
  props: TextInputProps<T, K>
) {
  const [isFocus, setIsFocus] = useState(false)
  const componentId = useId()
  const { translate } = useTranslate()

  function onFocus(event: React.FocusEvent<HTMLInputElement>) {
    setIsFocus(true)
    props?.onFocus && props?.onFocus(event)
  }

  function onBlur(event: React.FocusEvent<HTMLInputElement>) {
    setIsFocus(false)
    props?.onBlur && props?.onBlur(event)
  }
  return (
    <Box sx={styles.container}>
      <Controller<FieldValues>
        name={props.name}
        control={props.control as unknown as Control<FieldValues>}
        render={({ field: { onChange, value }, fieldState: { error } }) => (
          <>
            <InputLabel
              sx={{
                ...styles.labelContainer,
                color: isFocus ? PRIMARY : INPUT_LABEL_BLUR
              }}
              error={!!error}
              htmlFor={componentId}
              required={props?.required}
            >
              <Typography>{props.label}</Typography>
            </InputLabel>

            <Autocomplete<{ label: string; value: number | string | boolean }>
              options={
                toArray(props.selectOptions) as {
                  label: string
                  value: string | number | boolean
                }[]
              }
              disabled={props.disabled}
              disableClearable={true as unknown as false}
              noOptionsText={translate("no_options")}
              // eslint-disable-next-line @typescript-eslint/ban-ts-comment
              //@ts-ignore
              // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
              getOptionDisabled={props.getOptionDisabled}
              getOptionLabel={(option) => option.label}
              renderInput={(params) => (
                <TextField {...params} placeholder={props.placeholder} />
              )}
              onChange={(_, selectedOption) => {
                onChange({ target: { value: selectedOption?.value } })
                // props.hasSoundOption &&
                //   playSound(selectedOption?.value as string)
              }}
              value={(
                toArray(props.selectOptions) as {
                  label: string
                  value: string | number | boolean
                }[]
              ).find(
                (option) =>
                  (option as { value?: string | number | boolean }).value ===
                  value
              )}
              onFocus={onFocus}
              onBlur={onBlur}
              id={componentId}
              sx={{
                "& .MuiOutlinedInput-root.MuiInputBase-sizeSmall": {
                  pt: 0,
                  pl: 0,
                  pb: 0
                },
                " input": {
                  padding: "2px 4px!important"
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: error ? "#d32f2f" : undefined
                },
                ".MuiSelect-select caption": {
                  color: "text.disabled"
                },
                ...props?.sx
              }}
            />
            <FormHelperText
              error={!!error}
              sx={{ display: !!error ? "block" : "none" }}
            >
              {error ? error?.message : <></>}
            </FormHelperText>
          </>
        )}
      />
    </Box>
  )
}
