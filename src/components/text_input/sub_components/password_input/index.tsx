import Visibility from "@mui/icons-material/Visibility"
import VisibilityOff from "@mui/icons-material/VisibilityOff"
import IconButton from "@mui/material/IconButton"
import InputAdornment from "@mui/material/InputAdornment"
import { useState } from "react"
import { FieldValues } from "react-hook-form"

import PrimaryInput, {
  TextInputProps
} from "@components/text_input/sub_components/primary_input"

export default function PasswordInput<T extends FieldValues, K = unknown>(
  props: TextInputProps<T, K>
) {
  const [showPassword, setShowPassword] = useState(false)

  function handleClickShowPassword() {
    setShowPassword((show) => !show)
  }

  return (
    <PrimaryInput
      {...props}
      type={showPassword ? "text" : "password"}
      InputProps={{
        ...props.InputProps,
        endAdornment: (
          <PasswordVisibilityArea
            showPassword={showPassword}
            onClick={handleClickShowPassword}
          />
        )
      }}
    />
  )
}

function PasswordVisibilityArea({
  showPassword,
  onClick
}: {
  showPassword: boolean
  onClick: () => void
}) {
  return (
    <InputAdornment position="end" sx={{ opacity: 0.7 }}>
      <IconButton onClick={onClick} edge="end">
        {showPassword ? <VisibilityOff /> : <Visibility />}
      </IconButton>
    </InputAdornment>
  )
}
