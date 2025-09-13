import axiosClient from "../client"

export interface SignupPayload {
  firstName: string
  lastName: string
  email: string
  password: string
}

export interface SigninPayload {
  email: string
  password: string
}

export interface AuthResponse {
  token: string
  user: {
    id: number
    email: string
    firstName: string
    lastName: string
  }
}

export async function signup(payload: SignupPayload): Promise<AuthResponse> {
  const res = await axiosClient.post<AuthResponse>("/signup", payload)
  return res.data
}

export async function signin(payload: SigninPayload): Promise<AuthResponse> {
  const res = await axiosClient.post<AuthResponse>("/signin", payload)
  return res.data
}

export const login = signin

export async function getCustomers() {
  const res = await axiosClient.get("/customers")
  return res.data
}

export async function deleteCustomer(id: number) {
  const res = await axiosClient.delete(`/customers/${id}`)
  return res.data
}

export async function deleteAllCustomers() {
  const res = await axiosClient.delete("/customers")
  return res.data
}

export async function recover(email: string) {
  const res = await axiosClient.post("/recover", { email })
  return res.data
}