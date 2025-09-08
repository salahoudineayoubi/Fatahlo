import { MenuItem, Stack } from "@mui/material"
import Autocomplete, {
  type AutocompleteProps
} from "@mui/material/Autocomplete"
import Box from "@mui/material/Box"
import Chip, { type ChipTypeMap } from "@mui/material/Chip"
import FormHelperText from "@mui/material/FormHelperText"
import InputLabel from "@mui/material/InputLabel"
import TextField from "@mui/material/TextField"
import Typography from "@mui/material/Typography"
import { useId, useMemo, useState } from "react"
import { Control, Controller, FieldValues } from "react-hook-form"

import { TextInputProps } from "@components/text_input/sub_components/primary_input"
import { INPUT_LABEL_BLUR, PRIMARY } from "@constants/colors"
import useTranslate from "@hooks/use_translate"
import { toArray } from "@utils/functions/to_array"

import styles from "./styles"

type SelectOption<T> = T & { label: string; value: string }

export default function AutoCompleteMultipleInput<
  T extends FieldValues,
  K = unknown
>({ tagType, selectOptions, ...props }: TextInputProps<T, K>) {
  const [isFocus, setIsFocus] = useState(false)
  const componentId = useId()
  const { translate } = useTranslate()
  const [popoverOpen, setPopoverOpen] = useState(false)

  const closePopper = () => setPopoverOpen(false)
  const openPopper = () => setPopoverOpen(true)

  function onFocus(event: React.FocusEvent<HTMLInputElement>) {
    setIsFocus(true)
    props?.onFocus && props?.onFocus(event)
  }

  function onBlur(event: React.FocusEvent<HTMLInputElement>) {
    setIsFocus(false)
    props?.onBlur && props?.onBlur(event)
  }

  const TitleRightMemo = useMemo(() => {
    if (!props?.TitleRight) {
      return undefined
    }

    return props.TitleRight
  }, [props])

  return (
    <Box sx={styles.container}>
      <Controller<FieldValues>
        name={props.name}
        control={props.control as unknown as Control<FieldValues>}
        render={({ field: { onChange, value }, fieldState: { error } }) => (
          <>
            <Stack
              justifyContent={"space-between"}
              direction={"row"}
              spacing={2}
            >
              <InputLabel
                sx={{
                  ...styles.labelContainer,
                  color: isFocus ? PRIMARY : INPUT_LABEL_BLUR
                }}
                error={!!error}
                htmlFor={componentId}
                required={props?.required}
              >
                <Typography fontSize={props?.size === "small" ? 14 : undefined}>
                  {props.label}
                </Typography>
              </InputLabel>
              {TitleRightMemo}
            </Stack>
            {/*@ts-expect-error bbb*/}
            <Autocomplete<SelectOption<K>, true, true>
              disabled={props.disabled}
              disableClearable={true}
              multiple={true}
              open={popoverOpen}
              onOpen={openPopper}
              onClose={closePopper}
              noOptionsText={
                <Typography fontSize={14}>{translate("no_options")}</Typography>
              }
              {...(props as unknown as AutocompleteProps<
                K,
                true,
                true,
                true,
                ChipTypeMap["defaultComponent"]
              >)}
              options={(
                toArray<SelectOption<K>>(selectOptions as SelectOption<K>[]) ||
                []
              )?.filter(
                (option) =>
                  !(toArray(value as SelectOption<K>[]) || []).some(
                    (selectedOption) => selectedOption?.value === option?.value
                  )
              )}
              renderInput={(params) => (
                <TextField
                  {...params}
                  placeholder={props.placeholder}
                  size="small"
                  sx={{
                    "& .MuiInputBase-sizeSmall": {
                      paddingTop: 0,
                      paddingLeft: 0,
                      paddingBottom: 0
                    }
                  }}
                />
              )}
              getOptionLabel={(option) => {
                if (typeof option === "string") {
                  return option
                }
                if (props?.getOptionLabel) {
                  return props?.getOptionLabel(option)
                }

                return option?.label
              }}
              renderOption={(_, option) => {
                return (
                  <MenuItem
                    disabled={props?.disabled}
                    onClick={() => {
                      onChange({
                        target: {
                          value: [
                            ...toArray(value as SelectOption<K>[]),
                            option
                          ]
                        }
                      })
                      setPopoverOpen(false)
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: props?.size === "small" ? 14 : undefined,
                        color: (option as { color?: string })?.color
                      }}
                    >
                      {option.label}
                    </Typography>
                  </MenuItem>
                )
              }}
              onChange={(_, selectedOption) => {
                onChange({ target: { value: selectedOption } })
              }}
              value={value as SelectOption<K>[]}
              onFocus={onFocus}
              onBlur={onBlur}
              id={componentId}
              renderTags={
                !tagType || tagType === "default"
                  ? undefined
                  : (tagList) => {
                      return (
                        <Stack
                          direction={"row"}
                          flexWrap={"wrap"}
                          columnGap={1}
                          rowGap={0.5}
                        >
                          {toArray<{
                            color: string
                            label: string
                            value: string
                          }>(
                            tagList as unknown as SelectOption<{
                              color: string
                            }>[]
                          ).map((tag) => (
                            <Chip
                              disabled={props?.disabled}
                              size="small"
                              label={tag.label}
                              key={tag.label}
                              sx={{
                                background: "#F8F8F8",
                                p: 0,
                                fontSize: 12,
                                color: tag?.color,
                                borderRadius: 1
                              }}
                              onDelete={() => {
                                if (props?.disabled) {
                                  return
                                }
                                onChange({
                                  target: {
                                    value: (
                                      toArray(value as SelectOption<K>[]) || []
                                    )?.filter(
                                      (selectedOption) =>
                                        (
                                          selectedOption as {
                                            value: string
                                          }
                                        )?.value !== tag.value
                                    )
                                  }
                                })
                              }}
                            />
                          ))}
                        </Stack>
                      )
                    }
              }
              sx={{
                " input": {
                  padding: "5px!important",
                  fontSize: props?.size === "small" ? 14 : undefined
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
