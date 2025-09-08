import { Box, IconButton, Typography } from "@mui/material"
import useTranslate from "@hooks/use_translate"
import FacebookIcon from "@mui/icons-material/Facebook"
import TwitterIcon from "@mui/icons-material/Twitter"
import InstagramIcon from "@mui/icons-material/Instagram"
import LinkedInIcon from "@mui/icons-material/LinkedIn"

import VisaImg from "@assets/images/payments/visa.png"
import BankTransfertImg from "@assets/images/payments/bank_transfer.png"
import PaypalImg from "@assets/images/payments/paypal.png"
import OrangeImg from "@assets/images/payments/orange_money.png"
import MtnImg from "@assets/images/payments/mtn_mobile_money.png"
import ApplePayImg from "@assets/images/payments/apple_pay.png"
import GooglePayImg from "@assets/images/payments/google_pay.png"
import MpesaImg from "@assets/images/payments/mpesa_money.png"
import AirtelImg from "@assets/images/payments/airtel_money.png"
import MooveImg from "@assets/images/payments/moov_money.png"
import MasterImg from "@assets/images/payments/master.png"

import {
  footerBoxSx,
  gridBoxSx,
  columnTitleSx,
  linkListSx,
  linkItemSx,
  socialBoxSx,
  paymentIconsBoxSx,
  paymentIconSx,
  bottomBoxSx,
  copyrightSx,
  bottomLinkSx,
} from "./styles"

export default function Footer() {
  const { translate } = useTranslate()

  return (
    <footer>
      <Box sx={footerBoxSx}>
        <Box sx={gridBoxSx}>
          <Box>
            <Typography sx={columnTitleSx}>
              {translate("footer_shop") || "Shop"}
            </Typography>
            <Box component="ul" sx={linkListSx}>
              {[
                "footer_all_products",
                "footer_new_arrivals",
                "footer_featured",
                "footer_sale"
              ].map((key) => (
                <li key={key}>
                  <Box component="a" href="#" sx={linkItemSx}>
                    {translate(key)}
                  </Box>
                </li>
              ))}
            </Box>
          </Box>
          <Box>
            <Typography sx={columnTitleSx}>
              {translate("footer_help") || "Help"}
            </Typography>
            <Box component="ul" sx={linkListSx}>
              {[
                "footer_faq",
                "footer_shipping_returns",
                "footer_contact_us",
                "footer_track_order"
              ].map((key) => (
                <li key={key}>
                  <Box component="a" href="#" sx={linkItemSx}>
                    {translate(key)}
                  </Box>
                </li>
              ))}
            </Box>
          </Box>
          <Box>
            <Typography sx={columnTitleSx}>
              {translate("footer_about") || "About"}
            </Typography>
            <Box component="ul" sx={linkListSx}>
              {[
                { key: "footer_our_story", href: "/about-us" },
                { key: "footer_sustainability", href: "#" },
                { key: "footer_careers", href: "#" },
                { key: "footer_press", href: "#" }
              ].map(({ key, href }) => (
                <li key={key}>
                  <Box component="a" href={href} sx={linkItemSx}>
                    {translate(key)}
                  </Box>
                </li>
              ))}
            </Box>
          </Box>
          <Box>
            <Typography sx={columnTitleSx}>
              {translate("footer_connect") || "Follow us"}
            </Typography>
            <Box sx={socialBoxSx}>
              <IconButton component="a" href="https://facebook.com" target="_blank" rel="noopener" aria-label="Facebook">
                <FacebookIcon />
              </IconButton>
              <IconButton component="a" href="https://twitter.com" target="_blank" rel="noopener" aria-label="Twitter">
                <TwitterIcon />
              </IconButton>
              <IconButton component="a" href="https://instagram.com" target="_blank" rel="noopener" aria-label="Instagram">
                <InstagramIcon />
              </IconButton>
              <IconButton component="a" href="https://linkedin.com" target="_blank" rel="noopener" aria-label="LinkedIn">
                <LinkedInIcon />
              </IconButton>
            </Box>
          </Box>
        </Box>
        <Box sx={{
          maxWidth: 1400,
          mx: "auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 2,
          pt: 2,
          pb: 2
        }}>
          <Box sx={paymentIconsBoxSx}>
            {[
              { src: VisaImg, alt: "Visa" },
              { src: BankTransfertImg, alt: "Bank Transfert" },
              { src: AirtelImg, alt: "Airtel Money" },
              { src: ApplePayImg, alt: "Apple Pay" },
              { src: PaypalImg, alt: "PayPal" },
              { src: GooglePayImg, alt: "Google Pay" },
              { src: MasterImg, alt: "Master" },
              { src: MooveImg, alt: "Moove" },
              { src: MpesaImg, alt: "Mpesa Money" },
              { src: MtnImg, alt: "MTN Mobile Money" },
              { src: OrangeImg, alt: "Orange Mobile Money" }
            ].map((img) => (
              <Box key={img.alt} sx={paymentIconSx}>
                <img src={img.src} alt={img.alt} style={{ height: 28, width: "auto", display: "block" }} />
              </Box>
            ))}
          </Box>
          <Box sx={{ width: '100%', display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', mt: 2, position: 'relative' }}>
            <Typography component="p" sx={{ ...copyrightSx, m: 0, position: 'absolute', left: 0, right: 0, textAlign: 'center', width: '100%' }}>
              {translate("copyright") || "All rights reserved."}
            </Typography>
            <Box sx={{ display: 'flex', gap: 3, position: 'absolute', right: 0 }}>
              <Box component="a" href="#" sx={bottomLinkSx}>
                {translate("footer_terms_of_service") || "Terms of Service"}
              </Box>
              <Box component="a" href="#" sx={bottomLinkSx}>
                {translate("footer_privacy_policy") || "Privacy Policy"}
              </Box>
              <Box component="a" href="#" sx={bottomLinkSx}>
                {translate("footer_cookie_policy") || "Cookie Policy"}
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </footer>
  )
}