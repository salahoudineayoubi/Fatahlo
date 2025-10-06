import React from "react"
import Box from "@mui/material/Box"
import type { SxProps } from "@mui/material"
import { useNavigate } from "react-router-dom"
import styles from "./styles"

const Logo: React.FC<{ sx?: SxProps }> = ({ sx }) => {
  const navigate = useNavigate()
  return (
    <Box
      sx={{ cursor: "pointer", ...sx }}
      onClick={() => navigate("/")}
      aria-label="Aller à l'accueil"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 600 150"
        width="100%"
        height="100%"
        role="img"
        aria-labelledby="title"
      >
        <title id="title">PemiMarket logo</title>
        <text
          x="0"
          y="100"
          fontFamily="Segoe UI, Roboto, Helvetica, Arial, sans-serif"
          fontSize="90"
          fontWeight="700"
          fill="#0b7a74"
        >
          Pemi
          <tspan fill="#12b886">Market</tspan>
        </text>
      </svg>
    </Box>
  )
}

export default Logo