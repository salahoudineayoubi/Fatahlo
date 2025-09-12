import CssBaseline from "@mui/material/CssBaseline"
import { ThemeProvider } from "@mui/material/styles"
import { RouterProvider } from "react-router-dom"
import { ToastContainer } from "react-toastify"

import { AppContextProvider } from "./contexts/app_context"
import { ShopProvider } from "./contexts/page_contexts/shop_context" // <-- Ajoute cet import
import UnauthorizedPage from "@pages/unauthorized"

import "react-toastify/dist/ReactToastify.css"

import theme from "./constants/theme"
import router from "./navigations/router"

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppContextProvider>
        <ShopProvider>
          <UnauthorizedPage />
          <RouterProvider router={router} />
        </ShopProvider>
      </AppContextProvider>
      <ToastContainer />
    </ThemeProvider>
  )
}