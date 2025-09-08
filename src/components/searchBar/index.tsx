import React from "react"
import { Autocomplete, TextField, InputAdornment } from "@mui/material"
import SearchIcon from "@mui/icons-material/Search"
import useTranslate from "@hooks/use_translate"
import type { SxProps } from "@mui/material"
import { container, textField, icon } from "./styles"

type Props = {
  options: string[]
  placeholderKey?: string
  sx?: SxProps
}
export const SearchBar: React.FC<Props> = ({
  options,
  placeholderKey = "search_placeholder",
  sx
}) => {
  const { translate } = useTranslate()

  // Filtre les propriétés valides pour sx
  const filterValidSxProps = (obj: any) => {
    if (!obj) return {}
    const validKeys = [
      "display",
      "alignItems",
      "width",
      "borderRadius",
      "flex",
      "backgroundColor",
      "height",
      "paddingRight",
      "padding",
      "color",
      "cursor",
      "fontSize",
      "paddingX",
      "paddingY",
      "minWidth",
      "maxWidth",
      "minHeight",
      "maxHeight",
      "margin",
      "marginX",
      "marginY",
      "boxSizing",
      "justifyContent",
      "gap"
    ]
    return Object.keys(obj)
      .filter((key) => validKeys.includes(key))
      .reduce(
        (acc, key) => {
          acc[key] = obj[key]
          return acc
        },
        {} as any
      )
  }

  return (
    <Autocomplete
      freeSolo
      options={options}
      disableClearable
      sx={{ ...filterValidSxProps(container), ...filterValidSxProps(sx) }}
      renderInput={(params) => (
        <TextField
          {...params}
          size="small"
          sx={textField}
          placeholder={translate(placeholderKey)}
          InputProps={{
            ...params.InputProps,
            type: "search",
            endAdornment: (
              <InputAdornment position="end">
                <SearchIcon sx={icon} />
              </InputAdornment>
            )
          }}
        />
      )}
    />
  )
}
