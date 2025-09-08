import { Box, SxProps } from "@mui/material"
import React from "react"

export default function Image({
  src,
  alt,
  sx
}: {
  src: string
  alt?: string
  sx?: SxProps
}) {
  return <Box component="img" src={src} alt={alt} sx={{ ...sx }} />
}
