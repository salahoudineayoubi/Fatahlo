import React, { useRef } from "react";
import { Box, Typography, Button } from "@mui/material";

type ImageUploadProps = {
  value: string | null
  onChange: (image: string | null) => void
}

const ImageUpload: React.FC<ImageUploadProps> = ({ value, onChange }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleButtonClick = () => {
    inputRef.current?.click();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = ev => onChange(ev.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = ev => onChange(ev.target?.result as string);
      reader.readAsDataURL(file);
    }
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
        {value && (
          <Box sx={{ mb: 2 }}>
            <img src={value} alt="collection" style={{ maxWidth: 120, maxHeight: 120, borderRadius: 8 }} />
          </Box>
        )}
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
          onChange={handleFileChange}
        />
      </Box>
    </Box>
  );
};

export default ImageUpload;