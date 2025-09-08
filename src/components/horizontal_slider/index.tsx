import React, { useRef } from "react";
import { IconButton, Box } from "@mui/material";
import { ArrowBackIos, ArrowForwardIos } from "@mui/icons-material";

interface HorizontalScrollerProps {
  children: React.ReactNode;
  scrollAmount?: number;
  containerWidth?: string | number;
  gap?: string | number;
}

export default function HorizontalScroller({
  children,
  scrollAmount = 300,
  containerWidth = "100%",
  gap = "1rem"
}: HorizontalScrollerProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    containerRef.current!.scrollLeft -= scrollAmount;
  };

  const scrollRight = () => {
    containerRef.current!.scrollLeft += scrollAmount;
  };

  return (
    <Box sx={{ position: "relative", width: containerWidth }}>
      {/* Bouton gauche */}
      <IconButton
        onClick={scrollLeft}
        sx={{
          position: "absolute",
          left: 0,
          top: "50%",
          transform: "translateY(-50%)",
          backgroundColor: "#fff",
          boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
          zIndex: 2,
          "&:hover": { backgroundColor: "#f0f0f0" }
        }}
      >
        <ArrowBackIos fontSize="small" sx={{ color: "#000" }} />
      </IconButton>

      {/* Container scrollable */}
      <Box
        ref={containerRef}
        sx={{
          overflowX: "auto",
          display: "flex",
          gap: gap,
          scrollBehavior: "smooth",
          padding: "0.5rem",
          scrollbarWidth: "none", // Firefox
          msOverflowStyle: "none", // IE 10+
          "&::-webkit-scrollbar": { display: "none" } // Chrome, Safari, Edge
        }}
      >
        {children}
      </Box>

      {/* Bouton droite */}
      <IconButton
        onClick={scrollRight}
        sx={{
          position: "absolute",
          right: 0,
          top: "50%",
          transform: "translateY(-50%)",
          backgroundColor: "#fff",
          boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
          zIndex: 2,
          "&:hover": { backgroundColor: "#f0f0f0" }
        }}
      >
        <ArrowForwardIos fontSize="small" sx={{ color: "#000" }} />
      </IconButton>
    </Box>
  );
}
