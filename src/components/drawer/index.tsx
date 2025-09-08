import React, { useEffect, useState } from "react"
import Box from "@mui/material/Box"
import Drawer from "@mui/material/Drawer"
import Typography from "@mui/material/Typography"
import IconButton from "@mui/material/IconButton"
import CloseIcon from "@mui/icons-material/Close"
import { SxProps } from "@mui/material"

export type Anchor = "top" | "left" | "bottom" | "right"

export default function AnchorTemporaryDrawer({
  anchor,
  open,
  onClose,
  children,
  title,
  sx
}: {
  anchor: Anchor
  open: boolean
  onClose: () => void
  children: React.ReactNode
  sx?: SxProps
  title?: string
}) {
  return (
    <Box>
      <React.Fragment key={anchor}>
        <Drawer anchor={anchor} open={open} onClose={onClose}>
          <Box sx={{ minWidth: "30rem", ...sx }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                backgroundColor: "#f9f9f9",
                padding: "1rem"
              }}
            >
              <Typography variant="h6" component="div">
                {title || "Drawer Title"}
              </Typography>
              <IconButton onClick={onClose}>
                <CloseIcon />
              </IconButton>
            </Box>
            <Box sx={{ margin: "2rem" }}>{children}</Box>
          </Box>
        </Drawer>
      </React.Fragment>
    </Box>
  )
}
