import Box from "@mui/material/Box"
import FormHelperText from "@mui/material/FormHelperText"
import InputLabel from "@mui/material/InputLabel"
import Typography from "@mui/material/Typography"
import { useId, useMemo, useState } from "react"
import { Control, Controller, FieldPath, FieldValues } from "react-hook-form"
import type { MultiValue, SingleValue } from "react-select"
import { AsyncPaginate } from "react-select-async-paginate"

import { INPUT_LABEL_BLUR, PRIMARY } from "@constants/colors"

import styles from "./styles"

type MultiSelectAsyncInputProps<T extends FieldValues> = {
  name: FieldPath<T>
  control: Control<T>
  selectDefaultValue?: { value: string; label: string }
  label: string
  placeholder: string
  isLoading?: boolean
  disabled?: boolean
  isMulti?: boolean
  closeMenuOnSelect?: boolean
  isOptionDisabled?: (option: { value: string; label: string }) => boolean
  maxMenuHeight?: number
  required?: boolean
  onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void
  loadOptions: () => Promise<{
    options: { value: string; label: string }[]
    hasMore: boolean
  }>
  defaultValue?: { value: string; label: string }[]
}

export default function AsyncPaginateInput<T extends FieldValues>(
  props: MultiSelectAsyncInputProps<T>
) {
  const [isFocus, setIsFocus] = useState(false)
  const componentId = useId()

  function onFocus(event: React.FocusEvent<HTMLInputElement>) {
    setIsFocus(true)
    props?.onFocus && props?.onFocus(event)
  }

  function onBlur(event: React.FocusEvent<HTMLInputElement>) {
    setIsFocus(false)
    props?.onBlur && props?.onBlur(event)
  }

  const defaultValue = useMemo(() => {
    if (
      props.isMulti === false &&
      props.defaultValue &&
      props.defaultValue.length > 0
    ) {
      return props.defaultValue[0]
    }
    return props.defaultValue
  }, [props.isMulti, props.defaultValue])

  return (
    <Box sx={styles.container}>
      <Controller<FieldValues>
        name={props.name.toString()}
        control={props.control as unknown as Control<FieldValues>}
        render={({ field: { onChange }, fieldState: { error } }) => (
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
            <AsyncPaginate
              isSearchable
              loadOptions={props.loadOptions}
              isMulti={props.isMulti === undefined ? true : props.isMulti}
              isDisabled={props.disabled}
              placeholder={props.placeholder}
              isLoading={props.isLoading}
              closeMenuOnSelect={props.closeMenuOnSelect}
              defaultValue={defaultValue}
              menuPosition="fixed"
              onChange={(
                selectedOptions:
                  | MultiValue<{ value: string; label: string }>
                  | SingleValue<{ value: string; label: string }>
                  | null
              ) => {
                if (selectedOptions && Array.isArray(selectedOptions)) {
                  onChange(
                    selectedOptions.map(
                      (option: { value: string; label: string }) => option.value
                    )
                  )
                } else if (selectedOptions && !Array.isArray(selectedOptions)) {
                  const option: { value: string; label: string } =
                    selectedOptions as { value: string; label: string }
                  onChange(option.value)
                }
              }}
              onBlur={onBlur}
              isOptionDisabled={props.isOptionDisabled}
              maxMenuHeight={props.maxMenuHeight}
              onFocus={onFocus}
              styles={{
                control: (baseStyles: any) => ({
                  ...baseStyles,
                  padding: "0.211rem"
                }),

                menu: (baseStyles: any) => ({
                  ...baseStyles,
                  marginTop: 0
                })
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
