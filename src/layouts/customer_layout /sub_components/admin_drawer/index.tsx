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
import ListIcon from '@mui/icons-material/List';
import CategoryIcon from '@mui/icons-material/Category'

interface AdminDrawerProps {
  sidebarOpen: boolean;
}
interface SearchForm {
  search: string;
}
const menuItems = [
  { label: "Accueil", icon: <Home />, to: "/admin/home" },
  { label: "Tableau de bord", icon: <AttachMoney />, to: "/admin/dashboard" },
  { label: "Commandes", icon: <Assignment />, to: "/admin/orders" },
  { label: "Produits", icon: <List />, to: "/admin/products" },
  { label: "Collections", icon: <ListIcon />, to: "/admin/collections" },
  { label: "Catégories", icon: <CategoryIcon />, to: "/admin/categories" }, // <-- Ajoute cette ligne
  { label: "Stock", icon: <ListIcon />, to: "/admin/stock" },
  { label: "Bons de commande", icon: <ListIcon />, to: "/admin/purchase-orders" },
  { label: "Transferts", icon: <ListIcon />, to: "/admin/transfers" },
  { divider: true },
  { label: "Clients", icon: <Contacts />, to: "/admin/users" },
  { label: "Marketing", icon: <Message />, to: "/admin/marketing" },
  { label: "Contenu", icon: <Chat />, to: "/admin/content" },
  { label: "Markets", icon: <GroupWork />, to: "/admin/markets" },
  { label: "Finances", icon: <Business />, to: "/admin/finances" },
  { label: "Analyses de données", icon: <LocalShipping />, to: "/admin/analytics" },
  { divider: true },
  { label: "Canaux de vente", section: true },
  { label: "Boutique en ligne", icon: <Home />, to: "/admin/online-store" },
  { label: "Point de vente", icon: <Home />, to: "/admin/pos" },
  { divider: true },
  { label: "Ajouter", icon: <List />, to: "/admin/apps/add" },
]
const DRAWER_WIDTH = 280;
const AdminDrawer = ({ sidebarOpen }: AdminDrawerProps) => {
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
            {menuItems.map((item, idx) => {
              if (item.section) {
                return <Box key={item.label} sx={{ pl: 2, py: 1, color: '#888', fontWeight: 600, fontSize: 13 }}>{item.label}</Box>
              }
              if (item.to) {
                return (
                  <Box component="li" key={item.label} sx={{ mb: 1 }}>
                    <NavLink to={item.to} style={{ textDecoration: 'none' }}>
                      <Box sx={styles.menuItemStyles(theme)}>
                        {item.icon}
                        <Box sx={{ fontSize: 14, mt: 0.5 }}>{item.label}</Box>
                      </Box>
                    </NavLink>
                  </Box>
                )
              }
              return null;
            })}
          </Box>
        </nav>
      </Box>
    </Drawer>
  );
};
export default AdminDrawer;



