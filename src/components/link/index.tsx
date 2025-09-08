import { Box, type LinkProps as MUILinkProps } from "@mui/material"
import { useNavigate } from "react-router-dom"

type LinkProps = MUILinkProps & { bold?: boolean }

export default function Link(props: LinkProps) {
  const navigate = useNavigate()

  return (
    <Box
      sx={{
        textDecoration: "none",
        color: "inherit",
        display: "flex",
        alignSelf: "center",
        ...props?.sx
      }}
    >
      <Box
        onClick={() => (props?.href ? navigate(props?.href) : undefined)}
        sx={{
          display: "inline",
          cursor: "pointer",
          fontWeight: props?.bold ? "bold" : "normal"
        }}
      >
        {props?.children}
      </Box>
    </Box>
  )
}
