import React, { useState, useRef, useEffect } from "react";
import { Box, Typography, useTheme } from "@mui/material";
import Link from "@components/link";
import useTranslate from "@hooks/use_translate";

// import UpdateImg from "@assets/images/banners/update.png";
// import StatsImg from "@assets/images/banners/stats.png";
// import TipsImg from "@assets/images/banners/tips.png";

export default function AdminAnnouncements() {
  const [active, setActive] = useState(0);
  const intervalRef = useRef<any>(null);
  const theme = useTheme();
  const t = useTranslate();

  const announcements = [
    {
      title: t.translate("new_feature", "Nouvelle fonctionnalité disponible"),
      subtitle: t.translate("check_details", "Découvrez les nouveautés"),
      // image: UpdateImg,
      bgLight: "#EAF6FF",
      bgDark: "#1E2A36",
      link: "/admin/updates",
    },
    {
      title: t.translate("monthly_stats", "Vos ventes ont augmenté de 15% ce mois-ci"),
      subtitle: t.translate("view_stats", "Voir les statistiques"),
      // image: StatsImg,
      bgLight: "#F3FFF2",
      bgDark: "#1E3622",
      link: "/admin/stats",
    },
    {
      title: t.translate("admin_tip", "Astuce : Automatisez vos commandes fournisseurs"),
      subtitle: t.translate("learn_more", "En savoir plus"),
      // image: TipsImg,
      bgLight: "#FFF6EA",
      bgDark: "#2B2320",
      link: "/admin/tips",
    },
  ];

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % announcements.length);
    }, 4000);
    return () => clearInterval(intervalRef.current);
  }, [announcements.length]);

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
        {t.translate("admin_announcements", "Annonces & Infos Admin")}
      </Typography>
      <Box sx={{ position: "relative", height: 110, overflow: "hidden" }}>
        <Box
          sx={{
            display: "flex",
            transition: "transform 0.5s cubic-bezier(.4,0,.2,1)",
            width: `${announcements.length * 100}%`,
            transform: `translateX(-${active * (100 / announcements.length)}%)`,
          }}
        >
          {announcements.map((a, idx) => (
            <Box
              key={idx}
              sx={{
                width: `${100 / announcements.length}%`,
                flexShrink: 0,
                px: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                bgcolor: theme.palette.mode === "dark" ? a.bgDark : a.bgLight,
                borderRadius: 3,
                minHeight: 90,
              }}
            >
              <Box sx={{ flex: 1 }}>
                <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 0.5 }}>
                  {a.title}
                </Typography>
                <Link
                  href={a.link}
                  sx={{
                    color: theme.palette.text.secondary,
                    fontSize: 15,
                    textDecoration: "none",
                    display: "inline-block",
                  }}
                >
                  {a.subtitle} &nbsp; &gt;
                </Link>
              </Box>
              <Box sx={{ ml: 2 }}>
                {/* <img src={a.image} alt={a.title} style={{ width: 60, height: 60 }} /> */}
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      {/* Dots navigation */}
      <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
        {announcements.map((_, idx) => (
          <Box
            key={idx}
            onClick={() => setActive(idx)}
            sx={{
              width: active === idx ? 20 : 10,
              height: 8,
              borderRadius: 4,
              bgcolor: active === idx ? theme.palette.primary.main : theme.palette.grey[400],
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
