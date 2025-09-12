import React from "react"
import { Box, Typography, Button } from "@mui/material"
import { Link } from "react-router-dom"
import { products } from "@utils/fake"

const arrivals = products
  .filter((p) => p.newArrival)
  .slice(0, 4)
  .map((p) => ({
    id: p.id,
    image: Array.isArray(p.images) ? p.images[0] : p.images,
    title: p.name,
    subtitle: `Découvrez notre nouveauté : ${p.name}`,
    link: `/product/${p.id}`,
    linkLabel: "VOIR LE PRODUIT",
  }))

const NewArrivals: React.FC = () => (
  <Box sx={{ width: "100%", py: 4 }}>
    <Typography variant="h4" align="center" sx={{ fontWeight: 700, mb: 4, letterSpacing: 1 }}>
      NEW ARRIVALS
    </Typography>
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, 1fr)",
          md: "repeat(auto-fit, minmax(220px, 1fr))",
        },
        gap: { xs: 3, sm: 4 },
        width: "100%",
        maxWidth: 1400, 
        mx: "auto",     
        justifyItems: "center",
      }}
    >
      {arrivals.map((item) => (
        <Box
          key={item.id}
          sx={{
            width: "100%",
            maxWidth: 340,
            minWidth: 0,
            mx: "auto",
            position: "relative",
            height: { xs: 320, sm: 380, md: 420 },
            borderRadius: 3,
            overflow: "hidden",
            boxShadow: "0 4px 16px rgba(0,0,0,0.13)",
            background: "#eee",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
          }}
        >
          <Box
            component="img"
            src={item.image}
            alt={item.title}
            sx={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
              position: "absolute",
              top: 0,
              left: 0,
              zIndex: 1,
              minWidth: 0
            }}
          />
          <Box
            sx={{
              position: "relative",
              zIndex: 2,
              p: 3,
              color: "#fff",
              background: "linear-gradient(180deg,rgba(0,0,0,0.05) 40%,rgba(0,0,0,0.7) 100%)",
              textAlign: "left",
              mt: "auto",
              minWidth: 0
            }}
          >
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 1, wordBreak: 'break-word' }}>
              {item.title}
            </Typography>
            <Typography variant="body1" sx={{ mb: 2, wordBreak: 'break-word' }}>
              {item.subtitle}
            </Typography>
            <Button
              component={Link}
              to={item.link}
              variant="contained"
              color="secondary"
              sx={{ fontWeight: 600, bgcolor: "#fff", color: "#222", '&:hover': { bgcolor: "#f5f5f5" } }}
            >
              {item.linkLabel}
            </Button>
          </Box>
        </Box>
      ))}
    </Box>
  </Box>
)

export default NewArrivals