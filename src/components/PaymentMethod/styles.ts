import { SxProps, Theme } from "@mui/system";

const styles: Record<string, SxProps<Theme>> = {
  paymentLogos: {
    display: "flex",
    flexDirection: "column",
    gap: 1,
    padding: 2,
    border: "1px solid",
    borderColor: (theme) => theme.palette.divider,
    borderRadius: 2,
    marginTop: 2,
  },
  paymentHeader: {
    display: "flex",
    alignItems: "center",
    gap: 1,
    marginBottom: 1,
  },
  logoContainer: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    alignItems: "center",
    justifyContent: "center",
    rowGap: "0px",
    maxWidth: "350px"
  },
};

export default styles;
