import * as yup from "yup"

export const createCustomerSchema = yup.object({
  firstName: yup.string().min(2, "First name too short").required("First name is required"),
  lastName: yup.string().min(2, "Last name too short").required("Last name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup.string().min(6, "Password too short").required("Password is required"),
  newsletter: yup.boolean().required(), // <-- Ajoute .required() ici
})