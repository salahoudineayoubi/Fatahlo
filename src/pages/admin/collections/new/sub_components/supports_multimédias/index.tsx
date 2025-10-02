import React, { useRef } from "react";
import { Box, Typography, Button } from "@mui/material";

type SupportsMultimediasProps = {
  value: (string | File)[];
  onChange: (files: (string | File)[]) => void;
};

const SupportsMultimedias: React.FC<SupportsMultimediasProps> = ({ value, onChange }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleImportClick = () => {
    inputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files ? Array.from(e.target.files) : [];
    onChange([...value, ...files]);
  };

  return (
    <Box>
      <Typography variant="subtitle2" sx={{ mb: 1 }}>
        Supports multimédias
      </Typography>
      <Box
        sx={{
          border: "1px dashed",
          borderColor: "grey.400",
          borderRadius: 2,
          p: 3,
          textAlign: "center",
          bgcolor: "background.paper",
        }}
      >
        <Button variant="outlined" size="small" onClick={handleImportClick}>
          Importer
        </Button>
        <Button
          variant="text"
          size="small"
          sx={{ fontWeight: 600, ml: 2 }}
          onClick={handleImportClick}
        >
          Sélectionner un fichier existant
        </Button>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
          Accepte les images, les vidéos ou les modèles 3D
        </Typography>
        <input
          ref={inputRef}
          type="file"
          accept="image/*,video/*,.glb,.gltf"
          hidden
          multiple
          onChange={handleFileChange}
        />
      </Box>
    </Box>
  );
};

export default SupportsMultimedias;