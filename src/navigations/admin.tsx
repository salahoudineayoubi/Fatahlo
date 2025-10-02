import React, { useState } from "react";
import type { RouteObject } from "react-router-dom";
import { Navigate } from "react-router-dom";
import CustomerLayout from "@layouts/customer_layout ";
import CustomerThemeProvider from "theme/CustomerThemeProvider";
import path from "path";
import HomePage from "@pages/admin/home";
import ProfilePage from "@pages/admin/profile";
import CommandesPage from '@pages/admin/orders';
import MessagesPage from "@pages/admin/messages";
import PaymentPage from "@pages/admin/payment";
import  CouponPage from "@pages/admin/coupons";
import ContactsPage from "@pages/admin/contacts";
import CollectionPage from "@pages/admin/collections";
import ProductsPage from "@pages/admin/products"
import HomePageCollection from "@pages/admin/collections/home-page"
import AddProductPage from "@pages/admin/products/add"
import  UsersPage from "@pages/admin/users"
import NewCollection from "@pages/admin/collections/new";
import Dashboard from "@pages/admin/dashboard";
import StockPage from "@pages/admin/stock";
import AdminCategoriesPage from "@pages/admin/categories";
import UpdateProductPage from "@pages/admin/products/update";
const CustomerLayoutWrapper = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const handleSidebarToggle = () => {
    setSidebarOpen(!sidebarOpen);
  };
  return (
    <CustomerLayout sidebarOpen={sidebarOpen} onSidebarToggle={handleSidebarToggle} />
  );
};

const AdminNavigation: RouteObject[] = [
  {
    path: "/admin",
    element: <CustomerThemeProvider><CustomerLayoutWrapper /></CustomerThemeProvider>,
    children: [
      {
        index: true,
        element: <Navigate to="home" replace />,
      },
      {
        path: "home",
        element: <HomePage />,
      },
      {
        path: "profile",
        element: <ProfilePage />,
      },
    
      {
        path: "orders",
        element: <CommandesPage />,
      },
      {
        path: "messages",
        element: <MessagesPage />,
      },

        {
        path: "products",
        element: <ProductsPage/>,
      },
      {
        path: "products/new_product",
        element: <AddProductPage />,
      },
      {
        path: "products/update",
        element: <UpdateProductPage />,
      },
      {
        path: "payment",
        element: <PaymentPage />,
      },
      {
        path :"coupons",
        element: <CouponPage />,
      },
   
   
      {
        path: "contacts",
        element: <ContactsPage />,
      },

      {
        path: "collections",
        element: <CollectionPage />,
      },

        {
        path: "products/new_product",
        element: <AddProductPage />,
      },
      
    {
        path: "dashboard",
        element: <Dashboard />,
      },
      {
        path: "collections/home-page",
        element: <HomePageCollection />,
      },  
          {
            path: "users",
            element: <UsersPage/>
          },
          {
            path: "collections/new",
            element: <NewCollection />
          },

          {
            path: "stock",
            element: <StockPage />
          },

              {
            path: "categories",
            element: <AdminCategoriesPage />
          }
    ],
  },
];
export default AdminNavigation;
