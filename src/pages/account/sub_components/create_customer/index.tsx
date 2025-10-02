// import React, { useState } from "react"
// import { useNavigate } from "react-router-dom"
// import { Box, Typography, TextField, Button, Checkbox, FormControlLabel } from "@mui/material"
// import { useForm, Controller, SubmitHandler } from "react-hook-form"
// import { yupResolver } from "@hookform/resolvers/yup"
// import { createCustomerSchema } from "./validation"
// // import { signup } from "../../../../api/auth"
// interface SignupFormData {
//   firstName: string
//   lastName: string
//   email: string
//   password: string
//   newsletter: boolean
// }
// const CreateCustomer: React.FC = () => {
//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState<string | null>(null)
//   const [success, setSuccess] = useState<string | null>(null)
//   const navigate = useNavigate()
//   const { control, handleSubmit, reset } = useForm<SignupFormData>({
//     resolver: yupResolver(createCustomerSchema),
//     defaultValues: {
//       firstName: "",
//       lastName: "",
//       email: "",
//       password: "",
//       newsletter: true,
//     },
//   })
//   // const handleFormSubmit: SubmitHandler<SignupFormData> = async (data) => {
//   //   setLoading(true)
//   //   setError(null)
//   //   setSuccess(null)
//   //   // try {
//   //   //   const res = await signup({
//   //   //     firstName: data.firstName,
//   //   //     lastName: data.lastName,
//   //   //     email: data.email,
//   //   //     password: data.password,
//   //   //   })
//   //     localStorage.setItem("token", res.token)
//   //     localStorage.setItem("user", JSON.stringify(res.user))
//   //     setSuccess("Account created successfully!")
//   //     reset()
//   //     navigate("/")
//   //   } catch (err: any) {
//   //     setError(err?.response?.data?.error || "Signup failed")
//   //   } finally {
//   //     setLoading(false)
//   //   }
//   // }
//   return (
//     <Box sx={{ maxWidth: 600, mx: "auto" }}>
//       <Typography variant="h4" sx={{ fontFamily: "Cormorant Garamond, serif", mb: 1 }}>
//         Create Customer
//       </Typography>
//       <Typography sx={{ mb: 3 }}>
//         Creating an account has many benefits: check out faster, keep more than one address, track orders and more.
//       </Typography>
//       <form onSubmit={handleSubmit(handleFormSubmit)}>
//         <Controller
//           name="firstName"
//           control={control}
//           render={({ field, fieldState }) => (
//             <TextField
//               {...field}
//               label="First Name"
//               variant="outlined"
//               fullWidth
//               error={!!fieldState.error}
//               helperText={fieldState.error?.message}
//               sx={{ mb: 3, borderRadius: 4 }}
//               InputProps={{ sx: { borderRadius: 4 } }}
//             />
//           )}
//         />
//         <Controller
//           name="lastName"
//           control={control}
//           render={({ field, fieldState }) => (
//             <TextField
//               {...field}
//               label="Last Name"
//               variant="outlined"
//               fullWidth
//               error={!!fieldState.error}
//               helperText={fieldState.error?.message}
//               sx={{ mb: 3, borderRadius: 4 }}
//               InputProps={{ sx: { borderRadius: 4 } }}
//             />
//           )}
//         />
//         <Controller
//           name="email"
//           control={control}
//           render={({ field, fieldState }) => (
//             <TextField
//               {...field}
//               label="Email"
//               variant="outlined"
//               fullWidth
//               error={!!fieldState.error}
//               helperText={fieldState.error?.message}
//               sx={{ mb: 3, borderRadius: 4 }}
//               InputProps={{ sx: { borderRadius: 4 } }}
//             />
//           )}
//         />
//         <Controller
//           name="password"
//           control={control}
//           render={({ field, fieldState }) => (
//             <TextField
//               {...field}
//               label="Password"
//               type="password"
//               variant="outlined"
//               fullWidth
//               error={!!fieldState.error}
//               helperText={fieldState.error?.message}
//               sx={{ mb: 2, borderRadius: 4 }}
//               InputProps={{ sx: { borderRadius: 4 } }}
//             />
//           )}
//         />
//         <Controller
//           name="newsletter"
//           control={control}
//           render={({ field }) => (
//             <FormControlLabel
//               control={<Checkbox {...field} checked={field.value} />}
//               label="Subscribe to our newsletter."
//               sx={{ mb: 2 }}
//             />
//           )}
//         />
//         <Button
//           type="submit"
//           variant="contained"
//           color="primary"
//           disabled={loading}
//           sx={{
//             borderRadius: 10,
//             px: 5,
//             py: 1,
//             bgcolor: "#222",
//             fontSize: 18,
//             "&:hover": { bgcolor: "#333" }
//           }}
//         >
//           {loading ? "Submitting..." : "Submit"}
//         </Button>
//         {error && (
//           <Typography color="error" sx={{ mt: 1, mb: 1, textAlign: "center" }}>{error}</Typography>
//         )}
//         {success && (
//           <Typography color="success.main" sx={{ mt: 1, mb: 1, textAlign: "center" }}>{success}</Typography>
//         )}
//       </form>
//     </Box>
//   )
// }
// export default CreateCustomer