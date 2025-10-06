import React, { useState } from "react";
import type { RouteObject } from "react-router-dom";
import { Navigate } from "react-router-dom";
import CustomerLayout from "@layouts/customer_layout ";
import CustomerThemeProvider from "theme/CustomerThemeProvider";
import HomePage from "@pages/admin/home";
import ProfilePage from "@pages/admin/profile";
import CommandesPage from '@pages/admin/orders';
import MessagesPage from "@pages/admin/litige";
import PaymentPage from "@pages/admin/payment";
import TrackingPage from "@pages/admin/tracking";
import ProductsPage from "@pages/admin/products"
import AddProductPage from "@pages/admin/products/add"
import  UsersPage from "@pages/admin/users"
import Dashboard from "@pages/admin/dashboard";
import StockPage from "@pages/admin/stock";
import AdminCategoriesPage from "@pages/admin/categories";
import UpdateProductPage from "@pages/admin/products/update";
import SourcingCreateForm from "@pages/admin/sourcing/sourcing_create";
import SourcingTracking from "@pages/admin/sourcing/sourcing_tracking"; 
import LogistiquePage from "@pages/admin/logistique";
import LitigePage from "@pages/admin/litige";
import CJDashboardPage from "@pages/admin/cjdashboard";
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
        path :"cjdashboard",
        element: <CJDashboardPage />,
      },
   
   
      {
        path: "litige",
        element: <LitigePage />,
      },

      {
        path: "tracking",
        element: <TrackingPage />,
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
            path: "users",
            element: <UsersPage/>
          },
  

          {
            path: "stock",
            element: <StockPage />
          },

              {
            path: "categories",
            element: <AdminCategoriesPage />
          },
          {
            path: "sourcing/create",
            element: <SourcingCreateForm />
          },
          {
            path: "sourcing/tracking",
            element: <SourcingTracking />
          },

             {
            path: "logistique",
            element: <LogistiquePage />
          },
    ],
  },
];
export default AdminNavigation;
