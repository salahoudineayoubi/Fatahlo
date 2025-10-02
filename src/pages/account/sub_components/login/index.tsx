// import React, { useState, useRef } from "react"
// import { Box, Typography, TextField, Button } from "@mui/material"
// import { useForm, Controller } from "react-hook-form"
// import { yupResolver } from "@hookform/resolvers/yup"
// import { loginSchema } from "./validation"
// // import { login,recover } from "../../../../api/auth"
// import { useNavigate } from "react-router-dom"
// type LoginFormData = {
//   email: string
//   password: string
// }
// // const Login: React.FC = () => {
// //   const [loading, setLoading] = useState(false)
// //   const [recovery, setRecovery] = useState(false)
// //   const [error, setError] = useState<string | null>(null)
// //   const [success, setSuccess] = useState<string | null>(null)
// //   const navigate = useNavigate()
// //   const emailRef = useRef<HTMLInputElement>(null)

// //   const { control, handleSubmit, reset } = useForm<LoginFormData>({
// //     resolver: yupResolver(loginSchema),
// //     defaultValues: { email: "", password: "" },
// //   })

// const handleFormSubmit = async (data: LoginFormData) => {
//   setError(null)
//   setSuccess(null)
//   if (recovery) {
//     setLoading(true)
//     try {
//       const response = await recover(data.email)
//       const msg = (response as { message?: string }).message
//       setSuccess(msg || `Recovery link sent to ${data.email}`)
//       setRecovery(false)
//       reset()
//       setTimeout(() => {
//         emailRef.current?.focus()
//       }, 0)
//     } catch (err: any) {
//       setError(err?.response?.data?.error || "Recovery failed")
//     } finally {
//       setLoading(false)
//     }
//   } else {
//     setLoading(true)
//   //   try {
//   //     const res = await login(data)
//   //     localStorage.setItem("token", res.token)
//   //     localStorage.setItem("user", JSON.stringify(res.user))
//   //     setSuccess("Login successful!")
//   //     navigate("/")
//   //   } catch (err: any) {
//   //     setError(err?.response?.data?.error || "Login failed")
//   //   } finally {
//   //     setLoading(false)
//   //   }
//   // }
// }
//   return (
//     <Box sx={{ maxWidth: 600, mx: "auto" }}>
//       <Typography variant="h4" sx={{ fontFamily: "Cormorant Garamond, serif", mb: 1 }}>
//         {recovery ? "Password Recovery" : "Login"}
//       </Typography>
//       <Typography sx={{ mb: 3 }}>
//         {recovery
//           ? "Enter your email to receive a password recovery link."
//           : "If you have an account, please sign in with your email address."}
//       </Typography>
//       <form onSubmit={handleSubmit(handleFormSubmit)}>
//         <Controller
//           name="email"
//           control={control}
//           render={({ field, fieldState }) => (
//             <TextField
//               {...field}
//               inputRef={emailRef}
//               label="Email"
//               name="email"
//               type="email"
//               variant="outlined"
//               fullWidth
//               error={!!fieldState.error}
//               helperText={fieldState.error?.message}
//               sx={{ mb: 3, borderRadius: 4 }}
//               InputProps={{ sx: { borderRadius: 4 } }}
//             />
//           )}
//         />
//         {!recovery && (
//           <Controller
//             name="password"
//             control={control}
//             render={({ field, fieldState }) => (
//               <TextField
//                 {...field}
//                 label="Password"
//                 name="password"
//                 type="password"
//                 variant="outlined"
//                 fullWidth
//                 error={!!fieldState.error}
//                 helperText={fieldState.error?.message}
//                 sx={{ mb: 3, borderRadius: 4 }}
//                 InputProps={{ sx: { borderRadius: 4 } }}
//               />
//             )}
//           />
//         )}
//         <Button
//           type="submit"
//           variant="contained"
//           color="primary"
//           disabled={loading}
//           sx={{
//             borderRadius: 10,
//             px: 5,
//             py: 1,
//             mb: 2,
//             bgcolor: "#222",
//             fontSize: 18,
//             "&:hover": { bgcolor: "#333" }
//           }}
//         >
//           {loading
//             ? recovery
//               ? "Sending..."
//               : "Signing in..."
//             : recovery
//               ? "Send Recovery Link"
//               : "Sign In"}
//         </Button>
//         {error && (
//           <Typography color="error" sx={{ mt: 1, mb: 1, textAlign: "center" }}>{error}</Typography>
//         )}
//         {success && (
//           <Typography color="success.main" sx={{ mt: 1, mb: 1, textAlign: "center" }}>{success}</Typography>
//         )}
//       </form>
//       <Typography
//         sx={{ mt: 1, cursor: "pointer", color: "primary.main" }}
//         onClick={() => {
//           setRecovery((v) => !v)
//           reset()
//           setTimeout(() => {
//             emailRef.current?.focus()
//           }, 0)
//         }}
//       >
//         {recovery ? "Back to login" : "Forgot your password?"}
//       </Typography>
//     </Box>
//   )
// }
// export default Login