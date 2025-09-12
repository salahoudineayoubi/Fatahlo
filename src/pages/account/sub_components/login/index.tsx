import React, { useState } from "react"
import { Box, Typography, TextField, Button } from "@mui/material"
import { useForm, Controller } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import { loginSchema } from "./validation"
import { useLoginPageContext } from "@contexts/page_contexts/public/login_page_context"

type LoginFormData = {
  email: string
  password: string
}

const Login: React.FC = () => {
  const { onSubmit, loading } = useLoginPageContext()
  const [recovery, setRecovery] = useState(false)

  const { control, handleSubmit, reset } = useForm<LoginFormData>({
    resolver: yupResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  })

  const handleFormSubmit = async (data: LoginFormData) => {
    if (recovery) {
      alert(`Recovery link sent to ${data.email}`)
      setRecovery(false)
      reset()
    } else {
      await onSubmit(data)
    }
  }

  return (
    <Box sx={{ maxWidth: 600, mx: "auto" }}>
      <Typography variant="h4" sx={{ fontFamily: "Cormorant Garamond, serif", mb: 1 }}>
        {recovery ? "Password Recovery" : "Login"}
      </Typography>
      <Typography sx={{ mb: 3 }}>
        {recovery
          ? "Enter your email to receive a password recovery link."
          : "If you have an account, please sign in with your email address."}
      </Typography>
      <form onSubmit={handleSubmit(handleFormSubmit)}>
        <Controller
          name="email"
          control={control}
          render={({ field, fieldState }) => (
            <TextField
              {...field}
              label="Email"
              name="email"
              type="email"
              variant="outlined"
              fullWidth
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
              sx={{ mb: 3, borderRadius: 4 }}
              InputProps={{ sx: { borderRadius: 4 } }}
            />
          )}
        />
        {!recovery && (
          <Controller
            name="password"
            control={control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                label="Password"
                name="password"
                type="password"
                variant="outlined"
                fullWidth
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
                sx={{ mb: 3, borderRadius: 4 }}
                InputProps={{ sx: { borderRadius: 4 } }}
              />
            )}
          />
        )}
        <Button
          type="submit"
          variant="contained"
          color="primary"
          disabled={loading}
          sx={{
            borderRadius: 10,
            px: 5,
            py: 1,
            mb: 2,
            bgcolor: "#222",
            fontSize: 18,
            "&:hover": { bgcolor: "#333" }
          }}
        >
          {loading
            ? recovery
              ? "Sending..."
              : "Signing in..."
            : recovery
              ? "Send Recovery Link"
              : "Sign In"}
        </Button>
      </form>
      <Typography
        sx={{ mt: 1, cursor: "pointer", color: "primary.main" }}
        onClick={() => {
          setRecovery((v) => !v)
          reset()
        }}
      >
        {recovery ? "Back to login" : "Forgot your password?"}
      </Typography>
    </Box>
  )
}

export default Login