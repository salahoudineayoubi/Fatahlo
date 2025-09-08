import type { RouteObject } from "react-router-dom"
import PublicLayout from "../layouts/public_layout"
import ErrorPage from "../pages/error"
import LoginPage from "../pages/public/login"
import SignupPage from "../pages/public/signup"
import { LoginPageContextProvider } from "../contexts/page_contexts/public/login_page_context"
import { SignupPageContextProvider } from "../contexts/page_contexts/public/signup_page_context"
import { RecoveryPageContextProvider } from "@contexts/page_contexts/public/recovery_page_context"
import RecoveryPage from "@pages/public/recovery-password"
import { VerifyPageContextProvider } from "@contexts/page_contexts/public/verify_page_context"
import VerifyPage from "@pages/public/verify-password"

const publicNavigation: RouteObject[] = [
  {
    path: "/public/login",
    element: (
      <PublicLayout>
        <LoginPageContextProvider>
          <LoginPage />
        </LoginPageContextProvider>
      </PublicLayout>
    ),
    errorElement: <ErrorPage />
  },
  {
    path: "/public/signup",
    element: (
      <PublicLayout>
        <SignupPageContextProvider>
          <SignupPage />
        </SignupPageContextProvider>
      </PublicLayout>
    ),
    errorElement: <ErrorPage />
  },
  {
    path: "/public/recovery-password",
    element: (
      <PublicLayout>
        <RecoveryPageContextProvider>
          <RecoveryPage />
        </RecoveryPageContextProvider>
      </PublicLayout>
    ),
    errorElement: <ErrorPage />
  },
  {
    path: "/public/verify-password",
    element: (
      <PublicLayout>
        <VerifyPageContextProvider>
          <VerifyPage />
        </VerifyPageContextProvider>
      </PublicLayout>
    ),
    errorElement: <ErrorPage />
  }


]

export default publicNavigation
