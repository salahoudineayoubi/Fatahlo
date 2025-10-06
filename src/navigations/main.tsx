import type { RouteObject } from "react-router-dom"
import ErrorPage from "../pages/error"
import { MainPageContextProvider } from "../contexts/page_contexts/main/main_page_context"
import MainLayout from "@layouts/main_layout"
import Header from "@components/header"
import Footer from "@components/footer"
import Home from "@pages/home"
import CJCategoriesPage from "@pages/home/categories"
import CJCategoryDetailPage from "@pages/category"
import AllProductsPage from "@pages/all_products" 
import DetailsProduct from "@pages/details_products" 
const mainNavigation: RouteObject[] = [
  {
    path: "/",
    element: (
      <MainLayout
        bgColor="secondary"
        HeaderComponent={Header}
        FooterComponent={Footer}
        ContextProvider={MainPageContextProvider}
      >
        <Home />
      </MainLayout>
    ),
    errorElement: <ErrorPage />
  },
  {
    path: "/cj-categories",
    element: (
      <MainLayout
        bgColor="secondary"
        ContextProvider={MainPageContextProvider}
        HeaderComponent={Header}
        FooterComponent={Footer}
      >
        <CJCategoriesPage />
      </MainLayout>
    ),
    errorElement: <ErrorPage />
  },
  {
    path: "/cj-category/:id",
    element: (
      <MainLayout
        bgColor="secondary"
        ContextProvider={MainPageContextProvider}
        HeaderComponent={Header}
        FooterComponent={Footer}
      >
        <CJCategoryDetailPage />
      </MainLayout>
    ),
    errorElement: <ErrorPage />
  },
  {
    path: "/all-products",
    element: (
      <MainLayout
        bgColor="secondary"
        ContextProvider={MainPageContextProvider}
        HeaderComponent={Header}
        FooterComponent={Footer}
      >
        <AllProductsPage />
      </MainLayout>
    ),
    errorElement: <ErrorPage />
  },
    {
    path: "/details-products/details/:id", 
    element: (
      <MainLayout
        bgColor="secondary"
        ContextProvider={MainPageContextProvider}
        HeaderComponent={Header}
        FooterComponent={Footer}
      >
        <DetailsProduct />
      </MainLayout>
    ),
    errorElement: <ErrorPage />
  }
]

export default mainNavigation