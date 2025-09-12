import type { RouteObject } from "react-router-dom"
import ErrorPage from "../pages/error"
import { MainPageContextProvider } from "../contexts/page_contexts/main/main_page_context"
import MainLayout from "@layouts/main_layout"
import Header from "@components/header"
import DetailsProduct from "@pages/details_products"
import Footer from "@components/footer"
import Home from "@pages/home"
import Checkout from "@pages/checkout"
import CategoryPage from "@pages/category"
import CategoriesPage from "@pages/home/categories" 
import AllProductsPage from "@pages/all_products"
import AccountPage from "@pages/account"
import CartPage from "@pages/cart"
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
    path: "/products",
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
  path: "/product/:id",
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
},

  {
    path: "/checkout",
    element: (
      <MainLayout
        bgColor="secondary"
        ContextProvider={MainPageContextProvider}
      >
        <Checkout />
      </MainLayout>
    ),
    errorElement: <ErrorPage />
  },

    {
    path: "/cart",
    element: (
      <MainLayout
        bgColor="secondary"
        ContextProvider={MainPageContextProvider}
      >
        <CartPage />
      </MainLayout>
    ),
    errorElement: <ErrorPage />
  },


  {
    path: "/account",
    element: (
      <MainLayout
        bgColor="secondary"
          FooterComponent={Footer}
        ContextProvider={MainPageContextProvider}
      >
        <AccountPage />
      </MainLayout>
    ),
    errorElement: <ErrorPage />
  },
  

  {
    path: "/categories",
    element: (
      <MainLayout
        bgColor="secondary"
        ContextProvider={MainPageContextProvider}
        HeaderComponent={Header}
        FooterComponent={Footer}
      >
        <CategoriesPage />
      </MainLayout>
    ),
    errorElement: <ErrorPage />
  },
  {
    path: "/categories/:category",
    element: (
      <MainLayout
        bgColor="secondary"
        ContextProvider={MainPageContextProvider}
        HeaderComponent={Header}
        FooterComponent={Footer}
      >
        <CategoryPage />
      </MainLayout>
    ),
    errorElement: <ErrorPage />
  }
]

export default mainNavigation