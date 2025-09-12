import React, { useRef } from "react";
import { Box, Typography, Button } from "@mui/material";

const ImageUpload: React.FC = () => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleButtonClick = () => {
    inputRef.current?.click();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    // Ici tu peux gérer le fichier déposé : e.dataTransfer.files[0]
  };

  return (
    <Box>
      <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 1 }}>
        Image
      </Typography>
      <Box
        onClick={handleButtonClick}
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        sx={{
          border: "1px dashed",
          borderColor: "grey.300",
          borderRadius: 2,
          p: 3,
          textAlign: "center",
          cursor: "pointer",
          bgcolor: "background.paper",
        }}
      >
        <Button variant="outlined" size="small" onClick={handleButtonClick}>
          Ajouter une image
        </Button>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          ou déposez une image à importer
        </Typography>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          hidden
          // onChange={...} // Ajoute ta logique ici si besoin
        />
      </Box>
    </Box>
  );
};

export default ImageUpload;