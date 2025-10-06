import React from "react"
import { Box, IconButton, Modal } from "@mui/material"
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew"
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos"
import CloseIcon from "@mui/icons-material/Close"

const ImageModal = ({
  open,
  onClose,
  images,
  selectedIndex,
  setSelectedIndex,
  styles,
}: any) => {
  const handlePrev = () => setSelectedIndex((selectedIndex - 1 + images.length) % images.length)
  const handleNext = () => setSelectedIndex((selectedIndex + 1) % images.length)
  return (
    <Modal open={open} onClose={onClose}>
      <Box
        sx={{
          ...styles?.modalBox,
          position: "relative",
          bgcolor: "rgba(0,0,0,0.96)",
          minHeight: "100vh",
          minWidth: "100vw",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <IconButton
          onClick={onClose}
          sx={{
            position: "absolute",
            top: 32,
            right: 32,
            color: "#fff",
            bgcolor: "rgba(0,0,0,0.5)",
            "&:hover": { bgcolor: "rgba(0,0,0,0.7)" },
            zIndex: 2100,
          }}
          aria-label="Close"
        >
          <CloseIcon fontSize="large" />
        </IconButton>
        <IconButton
          onClick={handlePrev}
          sx={{
            position: "absolute",
            left: 32,
            top: "50%",
            transform: "translateY(-50%)",
            color: "#fff",
            bgcolor: "rgba(0,0,0,0.5)",
            "&:hover": { bgcolor: "rgba(0,0,0,0.7)" },
          }}
        >
          <ArrowBackIosNewIcon fontSize="large" />
        </IconButton>
        <img
          src={images[selectedIndex].url}
          alt={images[selectedIndex].alt}
          style={{
            maxWidth: "90vw",
            maxHeight: "80vh",
            borderRadius: 12,
            boxShadow: "0 8px 32px rgba(0,0,0,0.25)",
            display: "block",
            margin: "auto",
            background: "#fff",
          }}
        />
        <IconButton
          onClick={handleNext}
          sx={{
            position: "absolute",
            right: 32,
            top: "50%",
            transform: "translateY(-50%)",
            color: "#fff",
            bgcolor: "rgba(0,0,0,0.5)",
            "&:hover": { bgcolor: "rgba(0,0,0,0.7)" },
          }}
        >
          <ArrowForwardIosIcon fontSize="large" />
        </IconButton>
      </Box>
    </Modal>
  )
}

export default ImageModal
