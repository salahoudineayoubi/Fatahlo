import type { RouteObject } from "react-router-dom"

import ErrorPage from "../pages/error"
import { MainPageContextProvider } from "../contexts/page_contexts/main/main_page_context"
import MainLayout from "@layouts/main_layout"
import Header from "@components/header"
// import Footer from "@components/footer"
import Home from "@pages/home"

const mainNavigation: RouteObject[] = [
  {
    path: "/",
    element: (
      <MainLayout
        bgColor="secondary"
        HeaderComponent={Header}
        // FooterComponent={Footer}
        ContextProvider={MainPageContextProvider}
      >
        <Home />
      </MainLayout>
    ),
    errorElement: <ErrorPage />
  }
]

export default mainNavigation
