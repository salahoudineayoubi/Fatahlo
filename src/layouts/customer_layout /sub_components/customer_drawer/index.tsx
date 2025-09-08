import React, { useState } from 'react';
import { Box, Drawer, useTheme } from '@mui/material';
import { useForm } from 'react-hook-form';
import {
  Home,
  Message,
  Chat,
  Assignment,
  AttachMoney,
  Contacts,
  List,
  Business,
  GroupWork,
  LocalShipping,
} from '@mui/icons-material';
import { NavLink } from 'react-router-dom';
import SearchInput from '@components/text_input/sub_components/search_input';
import LogoHeader from '../logo_header';
import * as styles from './styles';
import useTranslate from "@hooks/use_translate";

interface CustomerDrawerProps {
  sidebarOpen: boolean;
}
interface SearchForm {
  search: string;
}

const menuItems = [
  { label: "Home", icon: <Home />, to: "/customer/home" },
  { label: "Messages", icon: <Message />, to: "/customer/messages" },
  { label: "Lead Chat", icon: <Chat />, to: "/customer/lead-chat" },
  { label: "Orders", icon: <Assignment />, to: "/customer/orders" },
  { label: "Payment", icon: <AttachMoney />, to: "/customer/payment" },
  { label: "Contacts", icon: <Contacts />, to: "/customer/contacts" },
  { label: "My Lists", icon: <List />, to: "/customer/my-lists" },
  { label: "Sales Services", icon: <Business />, to: "/customer/sales-services" },
  { label: "Dropshipping Center", icon: <GroupWork />, to: "/customer/dropshipping-center" },
  { label: "Logistics", icon: <LocalShipping />, to: "/customer/logistics" },
];

const DRAWER_WIDTH = 280;

const CustomerDrawer = ({ sidebarOpen }: CustomerDrawerProps) => {
  const theme = useTheme();
  const t = useTranslate();
  const { control } = useForm<SearchForm>();
  const [searchValue, setSearchValue] = useState("");

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
  };

  return (
    <Drawer
      variant="persistent"
      anchor="left"
      open={sidebarOpen}
      sx={{
        ...styles.drawerStyles(theme),
        width: sidebarOpen ? DRAWER_WIDTH : 0,
        display: 'flex',
        flexDirection: 'column',
        pt: 2,
        bgcolor: theme.palette.background.default,
        zIndex: theme.zIndex.appBar + 1,
      }}
    >
      <Box sx={{ flexShrink: 0, mb: 1 }}>
        <LogoHeader />
      </Box>
      <Box sx={styles.searchContainerStyles(theme)}>
              <SearchInput
          name="search"
          control={control}
          placeholder={t.translate("search_placeholder", "")}
          sx={styles.searchInputStyles(theme)}
          value={searchValue}
          onChange={handleSearchChange}
        />
      </Box>
      <Box sx={{ flex: 1, overflowY: 'auto', ...styles.navigationStyles(theme) }}>
        <nav>
          <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
            {menuItems.map((item) => (
              <Box component="li" key={item.label} sx={{ mb: 1 }}>
                <NavLink to={item.to} style={{ textDecoration: 'none' }}>
                  <Box sx={styles.menuItemStyles(theme)}>
                    {item.icon}
                    <Box sx={{ fontSize: 14, mt: 0.5 }}>
                      {t.translate(item.label.toLowerCase().replace(/ /g, "_"), item.label)}
                    </Box>
                  </Box>
                </NavLink>
              </Box>
            ))}
          </Box>
        </nav>
      </Box>
    </Drawer>
  );
};

export default CustomerDrawer;



