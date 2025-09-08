const styles = {
  container: {
    bgcolor: "background.paper",
    p: 3,
    borderRadius: 3,
    boxShadow: 1,
    position: "relative",
    color: "text.primary",
  },
  title: {
    fontWeight: 600,
    mb: 3,
    color: "text.primary",
  },
  filters: {
    display: "flex",
    flexWrap: "wrap",
    gap: 2,
    mb: 2,
  },
  searchInput: {
    flex: 1,
    minWidth: 220,
  },
  selectInput: {
    minWidth: 160,
  },
  periodBox: {
    minWidth: 220,
    display: "flex",
    alignItems: "center",
    borderRadius: 2,
    border: "1px solid",
    borderColor: "divider",
    px: 1.5,
    py: 0.5,
    cursor: "pointer",
    flex: 1,
  },
  periodIcon: {
    mr: 1,
    color: "text.secondary",
  },
  periodTextField: {
    fontWeight: 500,
  },
  popup: {
    position: "absolute",
    top: 70,
    left: 0,
    bgcolor: "background.paper",
    borderRadius: 3,
    boxShadow: 5,
    p: 3,
    minWidth: 480,
    zIndex: 10,
    color: "text.primary",
  },
  popupHeader: {
    display: "flex",
    alignItems: "center",
    mb: 2,
  },
  popupTitle: {
    flex: 1,
    fontWeight: 600,
    fontSize: 16,
  },
  popupDates: {
    display: "flex",
    flexWrap: "wrap",
    gap: 2,
    mb: 2,
  },
  popupDateInput: {
    flex: 1,
    minWidth: 180,
  },
  popupButton: {
    minWidth: 120,
  },
  ordersList: {
    mt: 4,
  },
  orderCard: {
    mb: 3,
    borderRadius: 3,
    border: "1px solid",
    borderColor: "divider",
    overflow: "hidden",
    bgcolor: "background.paper",
    color: "text.primary",
  },
  orderHeader: {
    px: 2,
    py: 1.5,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    bgcolor: (theme: any) =>
      theme.palette.mode === "dark"
        ? theme.palette.grey[900]
        : theme.palette.grey[50],
    color: "text.primary",
  },
  orderHeaderLeft: {
    display: "flex",
    alignItems: "center",
    gap: 1,
  },
  orderNumber: {
    fontWeight: 600,
  },
  contactSeller: {
    color: "primary.main",
    fontSize: 14,
    fontWeight: 500,
    textDecoration: "underline",
  },
  orderContent: {
    px: 2,
    py: 2,
  },
  deliveryBefore: {
    fontWeight: 600,
    mb: 1,
  },
  orderArticle: {
    display: "flex",
    alignItems: "flex-start",
    gap: 2,
    mb: 2,
  },
  orderArticleImage: {
    width: 80,
    height: 80,
    borderRadius: 2,
    objectFit: "cover",
  },
  orderArticleName: {
    fontWeight: 500,
  },
  orderArticleDetails: {
    mt: 0.5,
  },
  orderDetailsButtonBox: {
    display: "flex",
    justifyContent: "flex-end",
    mt: 2,
  },
};

export default styles;
