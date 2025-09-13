import { Box, IconButton, Typography, TextField, Button, InputAdornment } from "@mui/material"
import useTranslate from "@hooks/use_translate"
import FacebookIcon from "@mui/icons-material/Facebook"
import TwitterIcon from "@mui/icons-material/Twitter"
import InstagramIcon from "@mui/icons-material/Instagram"
import LinkedInIcon from "@mui/icons-material/LinkedIn"
import YouTubeIcon from "@mui/icons-material/YouTube"
import PinterestIcon from "@mui/icons-material/Pinterest"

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
      <Box sx={{ minHeight: 200, width: "100vw", display: "flex", flexDirection: "column", bgcolor: "#181818", color: "#fff", pt: 6, pb: 2 }}>
        <Box sx={{ maxWidth: 1400, mx: "auto", width: "100%" }}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1fr 1fr 1.2fr" },
              gap: { xs: 4, md: 8 },
              mb: 4,
            }}
          >
            {/* SHOP BROOKSTONE.COM */}
            <Box>
              <Typography sx={{ ...columnTitleSx, color: "#fff", fontFamily: "serif", fontSize: 22, mb: 2 }}>
          PemiMarket
              </Typography>
              <Box component="ul" sx={linkListSx}>
                {[
                  { label: "Massage Chair Buyers Guide", href: "#" },
                  { label: "FAQ", href: "#" },
                  { label: "About Us", href: "#" },
                  { label: "Shipping Info", href: "#" },
                  { label: "Privacy Policy", href: "#" },
                  { label: "Prop 65", href: "#" },
                  { label: "Accessibility Statement", href: "#" },
                ].map((item) => (
                  <li key={item.label}>
                    <Box component="a" href={item.href} sx={{ ...linkItemSx, color: "#fff" }}>
                      {item.label}
                    </Box>
                  </li>
                ))}
              </Box>
            </Box>
            {/* CUSTOMER SERVICE */}
            <Box>
              <Typography sx={{ ...columnTitleSx, color: "#fff", fontFamily: "serif", fontSize: 22, mb: 2 }}>
                CUSTOMER SERVICE
              </Typography>
              <Box component="ul" sx={linkListSx}>
                {[
                  { label: "Corporate Gifting", href: "#" },
                  { label: "Contact Us", href: "#" },
                  { label: "Return Policy", href: "#" },
                  { label: "Order Tracking", href: "#" },
                  { label: "Product Manuals", href: "#" },
                  { label: "Your California Privacy Rights", href: "#" },
                  { label: "Accessibility Mode", href: "#" },
                ].map((item) => (
                  <li key={item.label}>
                    <Box component="a" href={item.href} sx={{ ...linkItemSx, color: "#fff" }}>
                      {item.label}
                    </Box>
                  </li>
                ))}
              </Box>
            </Box>
            {/* STAY IN THE LOOP */}
            <Box>
              <Typography sx={{ ...columnTitleSx, color: "#fff", fontFamily: "serif", fontSize: 22, mb: 2, letterSpacing: 1 }}>
                STAY IN THE LOOP
              </Typography>
              <Typography sx={{ mb: 2, fontSize: 15 }}>
                Join our Mailing List today and be the first to know about deals and new arrivals!
              </Typography>
              <TextField
                label="Email Address"
                variant="standard"
                fullWidth
                sx={{ mb: 2, input: { color: "#fff" }, label: { color: "#fff" } }}
                InputLabelProps={{ style: { color: "#fff" } }}
              />
              <TextField
                label="Phone Number"
                variant="standard"
                fullWidth
                sx={{ mb: 2, input: { color: "#fff" }, label: { color: "#fff" } }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <img src="https://flagcdn.com/us.svg" alt="US" style={{ width: 20, marginRight: 4 }} />
                    </InputAdornment>
                  ),
                }}
                InputLabelProps={{ style: { color: "#fff" } }}
              />
              <Typography sx={{ fontSize: 13, color: "#ccc", mb: 2 }}>
                By submitting this form and signing up for texts, you consent to receive marketing text messages (e.g. promos, cart reminders) from Brookstone at the number provided, including messages sent by autodialer. Consent is not a condition of purchase. Msg &amp; data rates may apply. Msg frequency varies. Unsubscribe at any time by replying STOP or clicking the unsubscribe link (where available). <a href="#" style={{ color: "#fff", textDecoration: "underline" }}>Privacy Policy</a>.<br />
                <br />
                This information will never be shared with a third party.
              </Typography>
              <Button
                variant="outlined"
                sx={{
                  borderColor: "#fff",
                  color: "#fff",
                  borderRadius: 20,
                  px: 5,
                  py: 1,
                  fontWeight: 500,
                  fontSize: 16,
                  mt: 1,
                  mb: 3,
                  '&:hover': { borderColor: "#fff", background: "#222" }
                }}
                fullWidth
              >
                Submit
              </Button>
            </Box>
          </Box>
          {/* Bottom bar */}
          <Box sx={{
            width: '100%',
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: 'center',
            justifyContent: 'space-between',
            mt: 4,
            pt: 2,
            borderTop: "1px solid #333"
          }}>
            <Typography component="p" sx={{ ...copyrightSx, color: "#fff", fontSize: 14 }}>
              © PemiMarket2025
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, mt: { xs: 2, md: 0 } }}>
              <IconButton component="a" href="https://facebook.com" target="_blank" rel="noopener" aria-label="Facebook" sx={{ color: "#fff" }}>
                <FacebookIcon />
              </IconButton>
              <IconButton component="a" href="https://instagram.com" target="_blank" rel="noopener" aria-label="Instagram" sx={{ color: "#fff" }}>
                <InstagramIcon />
              </IconButton>
              <IconButton component="a" href="https://youtube.com" target="_blank" rel="noopener" aria-label="YouTube" sx={{ color: "#fff" }}>
                <YouTubeIcon />
              </IconButton>
              <IconButton component="a" href="https://twitter.com" target="_blank" rel="noopener" aria-label="Twitter" sx={{ color: "#fff" }}>
                <TwitterIcon />
              </IconButton>
              <IconButton component="a" href="https://pinterest.com" target="_blank" rel="noopener" aria-label="Pinterest" sx={{ color: "#fff" }}>
                <PinterestIcon />
              </IconButton>
            </Box>
          </Box>
        </Box>
      </Box>
    </footer>
  )
}