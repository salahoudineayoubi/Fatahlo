import React, { useState, useMemo, useEffect } from "react";
import {
  Box,
  Typography,
  IconButton,
  MenuItem,
  TextField,
  useTheme,
  Grid,
  Card,
  CardMedia,
  Divider,
  Tooltip,
} from "@mui/material";
import { useForm } from "react-hook-form";
import CloseIcon from "@mui/icons-material/Close";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import useTranslate from "@hooks/use_translate";
import SearchInput from "@components/text_input/sub_components/search_input";
import DateInput from "@components/text_input/sub_components/date_input";
import SelectInput from "@components/text_input/sub_components/select_input";
import Button from "@components/button";
import LoadingScreen from "@components/loading_screen";
import EmptyState from "@components/empty_state";
import { commandesMock } from "@utils/fake";
import styles from "./styles";


export default function AllOrder() {
  const t = useTranslate();
  const theme = useTheme();
  const [loading, setLoading] = useState(false);
  const [commandes, setCommandes] = useState(commandesMock); // <-- local state for orders
  const { control, watch } = useForm({
    defaultValues: {
      search: "",
      orderDateType: "order_date",
      period: "3m",
      startDate: null as Date | null,
      endDate: null as Date | null,
      periodText: "",
    },
  });
const PERIOD_OPTIONS = [
  { value: "3m", label: t.translate("3m", "Les 3 derniers mois") },
  { value: "6m", label: t.translate("6m", "Les 6 derniers mois") },
  { value: "12m", label: t.translate("12m", "Les 12 derniers mois") },
];
  const [popupOpen, setPopupOpen] = useState(false);

  // Prepare for API: fetch commandes on mount (replace with real API later)
  useEffect(() => {
    setLoading(true);
    // TODO: Replace with API call
    // Example:
    // fetch("/api/commandes")
    //   .then(res => res.json())
    //   .then(data => setCommandes(data))
    //   .finally(() => setLoading(false));
    setCommandes(commandesMock); // mock for now
    setLoading(false);
  }, []);

  // Logique de recherche et filtre
  const search = watch("search");
  const orderDateType = watch("orderDateType");
  const period = watch("period");
  const startDate = watch("startDate");
  const endDate = watch("endDate");

  // Filtrage des commandes mockées
  const filteredCommandes = useMemo(() => {
    let result = commandes; // <-- use local state instead of commandesMock

    // Filtre par recherche (numéro, produit, vendeur)
    if (search) {
      const s = search.toLowerCase();
      result = result.filter(
        (cmd) =>
          String(cmd.id).includes(s) ||
          cmd.vendeur.toLowerCase().includes(s) ||
          cmd.articles.some((a) => a.name.toLowerCase().includes(s))
      );
    }

    function isValidDate(d: unknown): d is Date {
      return d instanceof Date && !isNaN(d.getTime());
    }

    if (isValidDate(startDate) && isValidDate(endDate)) {
      const start = startDate as Date;
      const end = endDate as Date;
      result = result.filter((cmd) => {
        const d = new Date(cmd.date);
        return (
          isValidDate(d) &&
          d.getTime() >= start.getTime() &&
          d.getTime() <= end.getTime()
        );
      });
    }

    return result;
  }, [search, orderDateType, period, startDate, endDate, commandes]);

  return (
    <LoadingScreen loading={loading}>
      <Box sx={styles.container}>
        <Typography variant="h5" sx={styles.title}>
          {t.translate("all_orders", "Toutes les commandes")}
        </Typography>

        {/* 🔎 Barre de recherche et filtres */}
        <Box sx={styles.filters}>
          <Box sx={styles.searchInput}>
            <SearchInput
              name="search"
              control={control}
              placeholder={t.translate(
                "search_order",
                "Recherchez par numéro, produit, vendeur..."
              )}
            />
          </Box>
          <Box sx={styles.selectInput}>
            <SelectInput
              name="orderDateType"
              control={control}
              label={undefined}
              fullWidth
            >
              <MenuItem value="order_date">
                {t.translate("order_date", "Date de commande")}
              </MenuItem>
              <MenuItem value="shipping_date">
                {t.translate("shipping_date", "Date d'expédition")}
              </MenuItem>
            </SelectInput>
          </Box>
          <Box sx={styles.periodBox} onClick={() => setPopupOpen(true)}>
            <CalendarMonthIcon sx={styles.periodIcon} />
            <TextField
              name="periodText"
              value={watch("periodText")}
              placeholder={t.translate("select_time", "Sélectionner une période")}
              variant="standard"
              fullWidth
              InputProps={{ readOnly: true, disableUnderline: true }}
              sx={styles.periodTextField}
              onClick={(e) => {
                e.stopPropagation();
                setPopupOpen(true);
              }}
            />
          </Box>
        </Box>
        {popupOpen && (
          <Box sx={styles.popup}>
            <Box sx={styles.popupHeader}>
              <Typography sx={styles.popupTitle}>
                {t.translate("select_time", "Sélectionner une période")}
              </Typography>
              <IconButton size="small" onClick={() => setPopupOpen(false)}>
                <CloseIcon />
              </IconButton>
            </Box>
            <Box sx={styles.popupDates}>
              <Box sx={styles.popupDateInput}>
                <DateInput
                  name="startDate"
                  control={control}
                  label={t.translate("start_date", "Date de début")}
                  fullWidth
                />
              </Box>
              <Box sx={styles.popupDateInput}>
                <DateInput
                  name="endDate"
                  control={control}
                  label={t.translate("end_date", "Date de fin")}
                  fullWidth
                />
              </Box>
              <Box sx={styles.popupButton}>
                <Button
                  variant="contained"
                  color="primary"
                  fullWidth
                  onClick={() => setPopupOpen(false)}
                >
                  {t.translate("confirm", "OK")}
                </Button>
              </Box>
            </Box>
            <SelectInput
              name="period"
              control={control}
              label={t.translate("period", "Période rapide")}
              fullWidth
            >
              {PERIOD_OPTIONS.map((opt) => (
                <MenuItem key={opt.value} value={opt.value}>
                  {opt.label}
                </MenuItem>
              ))}
            </SelectInput>
          </Box>
        )}

        {/* 📦 Liste des commandes */}
        <Box sx={styles.ordersList}>
          {filteredCommandes.length === 0 ? (
            <EmptyState
              title={
                startDate && endDate
                  ? t.translate(
                      "no_orders_for_period",
                      `Aucune commande trouvée pour la période sélectionnée`
                    )
                  : search
                  ? `Aucune commande trouvée pour "${search}"`
                  : t.translate("no_orders", "Aucune commande trouvée")
              }
  
            />
          ) : (
            filteredCommandes.map((cmd) => (
              <Card key={cmd.id} sx={styles.orderCard}>
                {/* En-tête */}
                <Box sx={styles.orderHeader}>
                  <Box sx={styles.orderHeaderLeft}>
                    <Typography sx={styles.orderNumber}>
                      🛡️ {t.translate("order_number", "Commande")} #{cmd.id}
                    </Typography>
                    <Divider orientation="vertical" flexItem />
                    <Typography variant="body2" color="text.secondary">
                      {cmd.date}
                    </Typography>
                    <Divider orientation="vertical" flexItem />
                    <Typography variant="body2" color="text.secondary">
                      {t.translate("total", "Total")} : USD {cmd.total}
                      <Tooltip
                        title={t.translate(
                          "order_total_amount",
                          "Montant total de la commande"
                        )}
                      >
                        <span style={{ marginLeft: 4, cursor: "help" }}>ⓘ</span>
                      </Tooltip>
                    </Typography>
                  </Box>
                  <Typography
                    component="a"
                    href="#"
                    sx={styles.contactSeller}
                  >
                    {t.translate("contact_seller", "Contacter le vendeur")}
                  </Typography>
                </Box>

                <Divider />

                {/* Contenu */}
                <Box sx={styles.orderContent}>
                  <Typography sx={styles.deliveryBefore}>
                    {t.translate("delivery_before", "Livraison avant le")} {cmd.livraison}
                  </Typography>

                  {cmd.articles.map((article) => (
                    <Box key={article.id} sx={styles.orderArticle}>
                      <CardMedia
                        component="img"
                        image={article.image}
                        alt={article.name}
                        sx={styles.orderArticleImage}
                      />
                      <Box>
                        <Typography sx={styles.orderArticleName}>{article.name}</Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={styles.orderArticleDetails}
                        >
                          {article.details}
                        </Typography>
                      </Box>
                    </Box>
                  ))}
                  <Box sx={styles.orderDetailsButtonBox}>
                    <Button>
                      {t.translate("view_details", "Voir les détails")}
                    </Button>
                  </Box>
                </Box>
              </Card>
            ))
          )}
        </Box>
      </Box>
    </LoadingScreen>
  );
}