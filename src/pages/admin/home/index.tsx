import React from "react";
import { Box, useTheme, useMediaQuery } from "@mui/material";
import useTranslate from "@hooks/use_translate";
import LoadingScreen from "@components/loading_screen";
import ProfileSummary from "./sub_components/profile_summary.";
import Favoris from "./sub_components/favoris";
import NavigationHistoriq from "./sub_components/navigation__historiq";
import Promotion from "./sub_components/promotion";
import ProductInspiration from "./sub_components/product_Inspiration";

const HomePage = () => {
  const t = useTranslate();
  // Prépare le terrain pour l'API
  const [loading, setLoading] = React.useState(false);
  // Ajoute ici les states pour les données API si besoin
  // const [profile, setProfile] = React.useState(null);
  // const [favoris, setFavoris] = React.useState([]);
  // const [history, setHistory] = React.useState([]);
  // const [promotions, setPromotions] = React.useState([]);
  // const [inspiration, setInspiration] = React.useState([]);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  // Utilise useEffect pour charger les données API plus tard
  // React.useEffect(() => {
  //   setLoading(true);
  //   // fetch data here
  //   setLoading(false);
  // }, []);

  return (
    <LoadingScreen loading={loading}>
      <Box>
        {isMobile ? (
          <>
            <ProfileSummary />
            <Promotion />
            <Favoris />
            <NavigationHistoriq />
            {/* <ProductInspiration /> */}
          </>
        ) : (
          <>
            <Box sx={{ display: "flex", gap: 2 }}>
              <Box sx={{ flex: 2, minWidth: 0 }}>
                <ProfileSummary />
              </Box>
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Promotion />
              </Box>
            </Box>
            <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Favoris />
              </Box>
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <NavigationHistoriq />
              </Box>
            </Box>
            {/* <ProductInspiration /> */}
          </>
        )}
        {/* ...other dashboard sections... */}
      </Box>
    </LoadingScreen>
  );
};

export default HomePage;
