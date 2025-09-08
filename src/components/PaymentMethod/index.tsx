import { Box, Typography } from "@mui/material";
import PaymentIcon from "@mui/icons-material/Payment";
import Image from "@components/image";
import styles from "./styles";
import visaLogo from "@assets/images/payments/visa.png";
import masterLogo from "@assets/images/payments/master.png";
import paypalLogo from "@assets/images/payments/paypal.png";
import applePayLogo from "@assets/images/payments/apple_pay.png";
import googlePayLogo from "@assets/images/payments/google_pay.png";
import orangeMoneyLogo from "@assets/images/payments/orange_money.png";
import mtnMobileMoneyLogo from "@assets/images/payments/mtn_mobile_money.png";
import mpesaMoneyLogo from "@assets/images/payments/mpesa_money.png";
import moovMoneyLogo from "@assets/images/payments/moov_money.png";
import bankTransferLogo from "@assets/images/payments/bank_transfer.png";
import airtelMoneyLogo from "@assets/images/payments/airtel_money.png";

export default function PaymentMethod() {
   const paymentLogos = [
    { src: visaLogo, alt: "Visa", width: 45 },
    { src: masterLogo, alt: "MasterCard", width: 45 },
    { src: paypalLogo, alt: "PayPal", width: 75 },
    { src: applePayLogo, alt: "Apple Pay", width: 45 },
    { src: googlePayLogo, alt: "Google Pay", width: 45 },
    { src: orangeMoneyLogo, alt: "Orange Money", width: 50 },
    { src: mtnMobileMoneyLogo, alt: "MTN Mobile Money", width: 60 },
    { src: mpesaMoneyLogo, alt: "Mpesa Money", width: 50 },
    { src: moovMoneyLogo, alt: "Moov Money", width: 50 },
    { src: bankTransferLogo, alt: "Bank Transfer", width: 80 },
    { src: airtelMoneyLogo, alt: "Airtel Money", width: 50 }
  ]
  return (
    <Box sx={styles.paymentLogos}>
      <Box sx={styles.paymentHeader}>
        <PaymentIcon sx={{ fontSize: 25, color: "primary.main" }} />
        <Typography variant="body2" fontWeight={500}>
          Payment Methods
        </Typography>
      </Box>
      <Box sx={styles.logoContainer}>
        {paymentLogos.map(({ src, alt, width = 20 }) => (
          <Image key={alt} src={src} alt={alt} sx={{ width }} />
        ))}
      </Box>
    </Box>
  );
}
