import React, { useEffect, useState, useRef } from "react";
import {
  Box,
  Typography,
  Avatar,
  Divider,
  useTheme,
} from "@mui/material";
import useTranslate from "@hooks/use_translate";
import CarouselMessageItem, { useCarouselMessages } from "./carousel_messages";
import Link from "@components/link";

const user = {
  name: "Salahoudine",
  avatar: "/assets/images/avatar",
};

export default function ProfileSummary() {
  const t = useTranslate();
  const theme = useTheme();
  const carouselMessages = useCarouselMessages();
  const [activeIndex, setActiveIndex] = useState(0);
  const intervalRef = useRef<any>(null);

  // Auto-slide logic
  useEffect(() => {
    if (carouselMessages.length > 0) {
      intervalRef.current = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % carouselMessages.length);
      }, 4000);
    }
    return () => clearInterval(intervalRef.current);
  }, [carouselMessages.length]);

  return (
    <Box
      sx={{
        width: "100%",
        bgcolor: theme.palette.background.paper,
        borderRadius: 0,
        p: { xs: 2, sm: 3, md: 4 },
        mb: 3,
      }}
    >
      {/* Header with avatar + greeting */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          mb: 3,
          gap: 2,
        }}
      >
        <Avatar
          src={user.avatar}
          alt={user.name}
          sx={{ width: 60, height: 60 }}
        />
        <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
          {t.translate("welcome_user", "Welcome")} {user.name}
        </Typography>
      </Box>

      {/* Admin quick links */}
      <Box
        sx={{
          display: "flex",
          alignItems: "stretch",
          justifyContent: "space-between",
          mb: 3,
        }}
      >
        {[
          { label: t.translate("dashboard", "Tableau de bord"), link: "/admin/dashboard" },
          { label: t.translate("users", "Utilisateurs"), link: "/admin/users" },
          { label: t.translate("settings", "Paramètres"), link: "/admin/settings" },
        ].map((item, idx) => (
          <React.Fragment key={idx}>
            <Box
              component={Link}
              href={item.link}
              underline="none"
              sx={{
                flex: 1,
                textAlign: "center",
                py: 2,
                "&:hover": { bgcolor: theme.palette.action.hover },
              }}
            >
              <Typography sx={{ fontWeight: 600, fontSize: 16 }}>
                {item.label}
              </Typography>
            </Box>
            {idx < 2 && <Divider orientation="vertical" flexItem />}
          </React.Fragment>
        ))}
      </Box>

      {/* Carousel messages (optional) */}
      {carouselMessages.length > 0 && (
        <>
          <Box
            sx={{
              position: "relative",
              height: 80,
              px: 1,
              overflow: "hidden",
            }}
          >
            <Box
              sx={{
                display: "flex",
                transition: "transform 0.5s cubic-bezier(.4,0,.2,1)",
                width: `${carouselMessages.length * 100}%`,
                transform: `translateX(-${
                  activeIndex * (100 / carouselMessages.length)
                }%)`,
              }}
            >
              {carouselMessages.map((msg, idx) => (
                <Box
                  key={idx}
                  sx={{ width: `${100 / carouselMessages.length}%`, flexShrink: 0 }}
                >
                  <CarouselMessageItem message={msg} />
                </Box>
              ))}
            </Box>
          </Box>

          {/* Carousel indicators */}
          <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
            {carouselMessages.map((_, idx) => (
              <Box
                key={idx}
                onClick={() => setActiveIndex(idx)}
                sx={{
                  width: activeIndex === idx ? 20 : 10,
                  height: 8,
                  borderRadius: 4,
                  bgcolor: activeIndex === idx ? "primary.main" : "grey.400",
                  mx: 0.5,
                  cursor: "pointer",
                  transition: "all 0.3s",
                }}
              />
            ))}
          </Box>
        </>
      )}
    </Box>
  );
}
