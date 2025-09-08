import React, { useState } from "react";
import type { RouteObject } from "react-router-dom";
import { Navigate } from "react-router-dom";
import CustomerLayout from "@layouts/customer_layout ";
import CustomerThemeProvider from "theme/CustomerThemeProvider";
import path from "path";
import HomePage from "@pages/customer/home";
import ProfilePage from "@pages/customer/profile";
import CommandesPage from '@pages/customer/orders';
import MessagesPage from "@pages/customer/messages";
import MyListsPage from "@pages/customer/my-lists";
import PaymentPage from "@pages/customer/payment";
import  CouponPage from "@pages/customer/coupons";
import QuotePage from "@pages/customer/quotes";
import LeadChatPage from "@pages/customer/lead-chat";
import ContactsPage from "@pages/customer/contacts";
import SaleServicePage from "@pages/customer/sales-services";
import DropshippingCenterPage from "@pages/customer/dropshipping-center";
import LogistiquePage from "@pages/customer/logistics";
const CustomerLayoutWrapper = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const handleSidebarToggle = () => {
    setSidebarOpen(!sidebarOpen);
  };
  return (
    <CustomerLayout sidebarOpen={sidebarOpen} onSidebarToggle={handleSidebarToggle} />
  );
};

const CustomerNavigation: RouteObject[] = [
  {
    path: "/customer",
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
        path: "my-lists",
        element: <MyListsPage />,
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
        path: "quotes",
        element: <QuotePage />,
      },
      {
        path:"lead-chat",
        element: <LeadChatPage />,
      },
      {
        path: "contacts",
        element: <ContactsPage />,
      },
      {
        path: "sales-services",
        element: <SaleServicePage />,
      },
      {
        path: "dropshipping-center",
        element: <DropshippingCenterPage />,
      },
      {
        path: "logistics",
        element: <LogistiquePage />,
      }
    ],
  },
];
export default CustomerNavigation;
