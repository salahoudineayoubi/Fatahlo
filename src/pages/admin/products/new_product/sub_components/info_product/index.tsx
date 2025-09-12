// Pour installer : npm install suneditor suneditor-react --legacy-peer-deps
import React, { useState } from "react";
import { Box, TextField, Typography, Button, Select, MenuItem, FormControl, InputLabel } from "@mui/material";
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import SunEditor from 'suneditor-react';
import 'suneditor/dist/css/suneditor.min.css';

export default function InfoProduct() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  return (
    <Box sx={{ bgcolor: 'background.paper', borderRadius: 3, p: 2, maxWidth: 700, mx: 'auto', mt: 2, boxShadow: 0, border: '1px solid', borderColor: 'divider' }}>
      <Box mb={2}>
        <Typography fontSize={15} fontWeight={500} mb={0.5}>Titre</Typography>
        <TextField
          fullWidth
          size="small"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="T-shirt à manches courtes"
        />
      </Box>
      <Box mb={2}>
        <Typography fontSize={15} fontWeight={500} mb={0.5}>Description</Typography>
        <Box sx={{ border: '2px solid', borderColor: 'primary.main', borderRadius: 2, overflow: 'hidden', background: 'white', minHeight: 120 }}>
          <SunEditor
            setContents={description}
            onChange={setDescription}
            setOptions={{
              height: "180",
              buttonList: [
                ['undo', 'redo', 'font', 'fontSize', 'formatBlock'],
                ['bold', 'underline', 'italic', 'strike', 'subscript', 'superscript'],
                ['fontColor', 'hiliteColor', 'textStyle'],
                ['removeFormat'],
                ['outdent', 'indent'],
                ['align', 'horizontalRule', 'list', 'table'],
                ['link', 'image', 'video'],
                ['fullScreen', 'showBlocks', 'codeView'],
                ['preview', 'print']
              ]
            }}
            placeholder="Décrivez votre produit..."
          />
        </Box>
      </Box>
      <Box mb={2}>
        <Typography fontSize={15} fontWeight={500} mb={0.5}>Supports multimédias</Typography>
        <Box sx={{ border: '1px dashed', borderColor: 'divider', borderRadius: 2, p: 2, bgcolor: 'background.default', display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 1 }}>
          <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
            <Button variant="contained" color="inherit" startIcon={<CloudUploadIcon />} size="small">Importer</Button>
            <Button variant="text" startIcon={<InsertDriveFileIcon />} size="small">Sélectionner un fichier existant</Button>
          </Box>
          <Typography fontSize={13} color="text.secondary" align="center">
            Accepte les images, les vidéos ou les modèles 3D
          </Typography>
        </Box>
      </Box>
      <Box mb={1}>
        <Typography fontSize={15} fontWeight={500} mb={0.5}>Catégorie</Typography>
        <FormControl fullWidth size="small">
          <InputLabel>Choisir une catégorie de produits</InputLabel>
          <Select
            value={category}
            label="Choisir une catégorie de produits"
            onChange={e => setCategory(e.target.value)}
          >
            <MenuItem value="">Choisir une catégorie de produits</MenuItem>
            <MenuItem value="femme">Vêtements femme</MenuItem>
            <MenuItem value="homme">Vêtements homme</MenuItem>
            <MenuItem value="enfants">Vêtements enfants</MenuItem>
          </Select>
        </FormControl>
      </Box>
      <Typography fontSize={13} color="text.secondary" mt={0.5}>
        Détermine les taux de taxation et ajoute des champs méta pour améliorer la recherche, les filtres et les ventes multicanaux
      </Typography>
    </Box>
  );
}
