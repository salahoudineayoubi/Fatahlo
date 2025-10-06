import React, { useState } from 'react';
import { Box, Drawer, useTheme, Collapse } from '@mui/material';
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
  ExpandLess,
  ExpandMore,
} from '@mui/icons-material';
import { NavLink } from 'react-router-dom';
import SearchInput from '@components/text_input/sub_components/search_input';
import LogoHeader from '../logo_header';
import * as styles from './styles';
import useTranslate from "@hooks/use_translate";
import ListIcon from '@mui/icons-material/List';
import CategoryIcon from '@mui/icons-material/Category';

interface AdminDrawerProps {
  sidebarOpen: boolean;
}
interface SearchForm {
  search: string;
}

const DRAWER_WIDTH = 280;

const AdminDrawer = ({ sidebarOpen }: AdminDrawerProps) => {
  const theme = useTheme();
  const t = useTranslate();
  const { control } = useForm<SearchForm>();
  const [searchValue, setSearchValue] = useState("");
  const [openSourcing, setOpenSourcing] = useState(false); // état pour le sous-menu sourcing

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
  };

  const handleToggleSourcing = () => {
    setOpenSourcing(!openSourcing);
  };

  const menuItems = [
    { label: "Accueil", icon: <Home />, to: "/admin/home" },
    { label: "Tableau de bord", icon: <AttachMoney />, to: "/admin/dashboard" },
    { label: "Commandes", icon: <Assignment />, to: "/admin/orders" },
    { label: "Produits", icon: <List />, to: "/admin/products" },
    { label: "Tracking", icon: <ListIcon />, to: "/admin/tracking" },
    { label: "Catégories", icon: <CategoryIcon />, to: "/admin/categories" },
    { label: "Stock", icon: <ListIcon />, to: "/admin/stock" },
    { label: "Logistique", icon: <ListIcon />, to: "/admin/logistique" },
    { divider: true },
    { label: "Clients", icon: <Contacts />, to: "/admin/users" },
    { label: "Payment", icon: <Message />, to: "/admin/payment" },
    { label: "Litige", icon: <Message />, to: "/admin/litige" },
    {
      label: "Sourcing",
      icon: <Chat />,
      subItems: [
        { label: "Créer un sourcing", to: "/admin/sourcing/create" },
        { label: "Suivi sourcing", to: "/admin/sourcing/tracking" },
      ],
    },

    { divider: true },
    { label: "Canaux de vente", section: true },
        { label: "Dashboard CJ", icon: <Message />, to: "/admin/cjdashboard" },
  ];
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

      {/* Barre de recherche */}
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

      {/* Navigation principale */}
      <Box sx={{ flex: 1, overflowY: 'auto', ...styles.navigationStyles(theme) }}>
        <nav>
          <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
            {menuItems.map((item) => {
              // Section titre
              if (item.section) {
                return (
                  <Box
                    key={item.label}
                    sx={{ pl: 2, py: 1, color: '#888', fontWeight: 600, fontSize: 13 }}
                  >
                    {item.label}
                  </Box>
                );
              }

              // Diviseur
              if (item.divider) {
                return <Box key={Math.random()} sx={{ borderBottom: '1px solid #eee', my: 1 }} />;
              }

              // Élément avec sous-menus
              if (item.subItems) {
                return (
                  <Box key={item.label}>
                    <Box
                      onClick={handleToggleSourcing}
                      sx={{
                        ...styles.menuItemStyles(theme),
                        cursor: 'pointer',
                        justifyContent: 'space-between',
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        {item.icon}
                        <Box sx={{ fontSize: 14, mt: 0.5 }}>{item.label}</Box>
                      </Box>
                      {openSourcing ? <ExpandLess /> : <ExpandMore />}
                    </Box>

                    {/* Sous-menus */}
                    <Collapse in={openSourcing} timeout="auto" unmountOnExit>
                      <Box component="ul" sx={{ listStyle: 'none', pl: 4, py: 1, m: 0 }}>
                        {item.subItems.map((sub) => (
                          <Box component="li" key={sub.label} sx={{ mb: 0.5 }}>
                            <NavLink
                              to={sub.to}
                              style={{ textDecoration: 'none', color: '#555' }}
                            >
                              <Box
                                sx={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: 1,
                                  p: 0.5,
                                  borderRadius: 1,
                                  '&:hover': {
                                    bgcolor: theme.palette.action.hover,
                                  },
                                }}
                              >
                                <Chat sx={{ fontSize: 18 }} />
                                <Box sx={{ fontSize: 13 }}>{sub.label}</Box>
                              </Box>
                            </NavLink>
                          </Box>
                        ))}
                      </Box>
                    </Collapse>
                  </Box>
                );
              }

              // Élément simple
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
                );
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
