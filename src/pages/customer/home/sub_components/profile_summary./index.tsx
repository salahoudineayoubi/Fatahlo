import React, { useEffect, useState, useRef } from "react";
import {
  Box,
  Typography,
  Avatar,
  Divider,
  useTheme,
  Tooltip,
} from "@mui/material";
import useTranslate from "@hooks/use_translate";
import CarouselMessageItem, { useCarouselMessages } from "./carousel_messages";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import Link from "@components/link"; 

const user = {
  name: "Salahoudine",
  avatar: "/assets/images/avatar",
  unreadMessages: 0,
  newQuotes: 0,
  coupons: 0,
};

export default function ProfileSummary() {
  const t = useTranslate();
  const theme = useTheme();
  const carouselMessages = useCarouselMessages();
  const [activeIndex, setActiveIndex] = useState(0);
  const intervalRef = useRef<any>(null);

  // Auto-slide logic
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % carouselMessages.length);
    }, 4000);
    return () => clearInterval(intervalRef.current);
  }, [carouselMessages.length]);

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "100%",
        bgcolor: theme.palette.background.paper,
        borderRadius: 0,
        p: { xs: 2, sm: 3, md: 4 },
        mb: 3,
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 3,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Avatar src={user.avatar} sx={{ width: 60, height: 60 }} />
          <Box>
            <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
              {user.name}
            </Typography>
            <Link
              href="/customer/profile"
              sx={{
                color: "primary.main",
                fontSize: 15,
                textDecoration: "underline",
                mt: 0.5,
                display: "inline-block",
              }}
            >
              {t.translate("profile", "Profil")}
            </Link>
          </Box>
        </Box>
        <Tooltip
          title={t.translate("support_tooltip", "Besoin d'aide ? Bénéficiez d'une assistance en ligne 24/7.")}
          arrow
          placement="bottom"
        >
          <Box>
            <Link
              href="/customer/support"
              sx={{
                fontWeight: 600,
                bgcolor: theme.palette.background.default,
                borderRadius: 2,
                px: 1.5,
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
              bold
            >
              <SupportAgentOutlinedIcon sx={{ fontSize: 22 }} />
              {t.translate("online_support", "Assistance en ligne")}
            </Link>
          </Box>
        </Tooltip>
      </Box>
      <Box
        sx={{
          display: "flex",
          alignItems: "stretch",
          justifyContent: "space-between",
          mb: 3,
        }}
      >
        {[
          { value: user.unreadMessages, label: t.translate("unread_messages", "Messages non lus"), link: "/customer/messages" },
          { value: user.newQuotes, label: t.translate("new_quotes", "Nouveaux devis"), link: "/customer/quotes" },
          { value: user.coupons, label: t.translate("coupons", "Coupons"), link: "/customer/coupons" },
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
              <Typography sx={{ fontWeight: 700, fontSize: 24 }}>
                {item.value}
              </Typography>
              <Typography sx={{ fontSize: 14, color: "text.secondary" }}>
                {item.label}
              </Typography>
            </Box>
            {idx < 2 && (
              <Divider orientation="vertical" flexItem />
            )}
          </React.Fragment>
        ))}
      </Box>
      <Box sx={{ position: "relative", height: 80, px: 1, overflow: "hidden" }}>
        <Box
          sx={{
            display: "flex",
            transition: "transform 0.5s cubic-bezier(.4,0,.2,1)",
            width: `${carouselMessages.length * 100}%`,
            transform: `translateX(-${activeIndex * (100 / carouselMessages.length)}%)`,
          }}
        >
          {carouselMessages.map((msg, idx) => (
            <Box key={idx} sx={{ width: `${100 / carouselMessages.length}%`, flexShrink: 0 }}>
              <CarouselMessageItem message={msg} />
            </Box>
          ))}
        </Box>
      </Box>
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
    </Box>
  );
}