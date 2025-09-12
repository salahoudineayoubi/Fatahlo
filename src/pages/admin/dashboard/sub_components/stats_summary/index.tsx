import React from "react";
import { Box, Typography, useTheme } from "@mui/material";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import GroupIcon from "@mui/icons-material/Group";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
interface StatsSummaryProps {
  totalOrders: number;
  totalSales: number;
  totalCustomers: number;
  totalRevenue: number;
}
const StatCard = ({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  color: string;
}) => {
  const theme = useTheme();
  return (
    <Box
      sx={{
        flex: 1,
        minWidth: 150,
        bgcolor: theme.palette.background.paper,
        borderRadius: 3,
        p: 2,
        display: "flex",
        alignItems: "center",
        mb: { xs: 2, sm: 0 },
        boxShadow: 1,
      }}
    >
      <Box
        sx={{
          bgcolor: color,
          color: "#fff",
          borderRadius: "50%",
          width: 44,
          height: 44,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          mr: 2,
        }}
      >
        {icon}
      </Box>
      <Box>
        <Typography variant="subtitle2" color="text.secondary">
          {label}
        </Typography>
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          {value}
        </Typography>
      </Box>
    </Box>
  );
};

const StatsSummary: React.FC<StatsSummaryProps> = ({
  totalOrders,
  totalSales,
  totalCustomers,
  totalRevenue,
}) => {
  const theme = useTheme();
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", sm: "row" },
        gap: 2,
        mb: 4,
        width: "100%",
      }}
    >
      <StatCard
        icon={<ReceiptLongIcon sx={{ fontSize: 28 }} />}
        label="Total commandes"
        value={totalOrders}
        color={theme.palette.primary.main}
      />
      <StatCard
        icon={<ShoppingCartIcon sx={{ fontSize: 28 }} />}
        label="Total ventes"
        value={totalSales}
        color={theme.palette.success.main}
      />
      <StatCard
        icon={<GroupIcon sx={{ fontSize: 28 }} />}
        label="Total clients"
        value={totalCustomers}
        color={theme.palette.info.main}
      />
      <StatCard
        icon={<MonetizationOnIcon sx={{ fontSize: 28 }} />}
        label="Revenu total"
        value={totalRevenue + " €"}
        color={theme.palette.warning.main}
      />
    </Box>
  );
};

export default StatsSummary;