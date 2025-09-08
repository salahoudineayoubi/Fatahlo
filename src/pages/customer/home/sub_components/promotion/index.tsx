import React, { useState, useRef, useEffect } from "react";
import { Box, Typography, useTheme } from "@mui/material";
import Link from "@components/link";
import useTranslate from "@hooks/use_translate";

import PromoImg1 from "@assets/images/banners/prom2.png";
import PromoImg2 from "@assets/images/banners/prom1.png";
import PromoImg3 from "@assets/images/banners/prom3.png";

export default function Promotion() {
  const [active, setActive] = useState(0);
  const intervalRef = useRef<any>(null);
  const theme = useTheme();
  const t = useTranslate();

  const promotions = [
    {
      title: t.translate("promo_friend", "Parrainer un ami"),
      subtitle: t.translate("promo_coupons", "Obtenez des coupons"),
      image: PromoImg1,
      bgLight: "#FFF6EA",
      bgDark: "#2B2320",
      link: "/customer/coupons",
    },
    {
      title: t.translate("promo_wix", "Commencez à vendre avec 30 % de réduction sur le plan Wix"),
      subtitle: t.translate("promo_wix_subtitle", "En savoir plus"),
      image: PromoImg2,
      bgLight: "#FFF6EA",
      bgDark: "#2B2320",
      link: "/customer/wix-promo",
    },
    {
      title: t.translate("promo_best_sellers", "Procurez-vous les articles préférés des acheteurs réguliers"),
      subtitle: t.translate("promo_best_sellers_subtitle", "Découvrez maintenant"),
      image: PromoImg3,
      bgLight: "#FFEAEA",
      bgDark: "#2B2320",
      link: "/customer/best-sellers",
    },
  ];

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % promotions.length);
    }, 4000);
    return () => clearInterval(intervalRef.current);
  }, [promotions.length]);

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
        {t.translate("promotion_title", "Promotion")}
      </Typography>
      <Box sx={{ position: "relative", height: 110, overflow: "hidden" }}>
        <Box
          sx={{
            display: "flex",
            transition: "transform 0.5s cubic-bezier(.4,0,.2,1)",
            width: `${promotions.length * 100}%`,
            transform: `translateX(-${active * (100 / promotions.length)}%)`,
          }}
        >
          {promotions.map((promo, idx) => (
            <Box
              key={idx}
              sx={{
                width: `${100 / promotions.length}%`,
                flexShrink: 0,
                px: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                bgcolor: theme.palette.mode === "dark" ? promo.bgDark : promo.bgLight,
                borderRadius: 3,
                minHeight: 90,
              }}
            >
              <Box sx={{ flex: 1 }}>
                <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 0.5 }}>
                  {promo.title}
                </Typography>
                <Link
                  href={promo.link}
                  sx={{
                    color: theme.palette.text.secondary,
                    fontSize: 15,
                    textDecoration: "none",
                    display: "inline-block",
                  }}
                >
                  {promo.subtitle} &nbsp; &gt;
                </Link>
              </Box>
              <Box sx={{ ml: 2 }}>
                <img src={promo.image} alt={promo.title} style={{ width: 60, height: 60 }} />
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
      <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
        {promotions.map((_, idx) => (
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