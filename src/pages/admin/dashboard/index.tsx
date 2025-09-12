import React from "react";
import { Box } from "@mui/material";
import StatsSummary from "./sub_components/stats_summary";
import TopProducts from "./sub_components/top_products";
import RecentOrders from "./sub_components/recent_orders";
import TipsOrAlerts from "./sub_components/tips_or_alerts";
import SalesChart from "./sub_components/sales_chart";
import StockAlerts from "./sub_components/stock_alerts";
import CustomerMessages from "./sub_components/customer_messages";
const Dashboard: React.FC = () => {
  const totalOrders = 0;
  const totalSales = 0;
  const totalCustomers = 0;
  const totalRevenue = 0;
  return (
    <Box sx={{ p: { xs: 2, md: 4 }, display: "flex", flexDirection: "column", gap: 3 }}>
      <StatsSummary
        totalOrders={totalOrders}
        totalSales={totalSales}
        totalCustomers={totalCustomers}
        totalRevenue={totalRevenue}
      />
      <TopProducts />
      <SalesChart />
      <RecentOrders />
      <TipsOrAlerts />
      <StockAlerts/>
      <CustomerMessages/>
    </Box>
  );
};

export default Dashboard;