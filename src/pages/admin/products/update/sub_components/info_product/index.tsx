import React, { useRef } from "react"
import { Box, TextField, Typography, Button, Select, MenuItem, FormControl, InputLabel } from "@mui/material"
import CloudUploadIcon from '@mui/icons-material/CloudUpload'
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile'
import SunEditor from 'suneditor-react'
import 'suneditor/dist/css/suneditor.min.css'
import { useQuery } from "@apollo/client"
import { GET_CATEGORIES } from "../../../../../../api/apollo/endpoints/category"

type InfoProductProps = {
  title: string
  description: string
  category: string
  subcategory?: string
  images: (string | File)[]
  onChange: (field: string, value: any) => void
  // Ajoute si besoin l'id pour la modification, mais ce n'est pas obligatoire ici
  // id?: string
}

export default function InfoProduct({
  title,
  description,
  category,
  subcategory,
  images,
  onChange,
  // id
}: InfoProductProps) {
  const { data, loading } = useQuery(GET_CATEGORIES)
  const categories = data?.categories || []
  const fileInputRef = useRef<HTMLInputElement>(null)

  const selectedCategory = categories.find((cat: any) => cat._id === category)
  const subcategories = selectedCategory?.subcategories || []

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) {
      onChange("images", Array.from(files))
    }
  }

  return (
    <Box sx={{ bgcolor: 'background.paper', borderRadius: 3, p: 2, maxWidth: 700, mx: 'auto', mt: 2, boxShadow: 0, border: '1px solid', borderColor: 'divider' }}>
      <Box mb={2}>
        <Typography fontSize={15} fontWeight={500} mb={0.5}>Titre</Typography>
        <TextField
          fullWidth
          size="small"
          value={title}
          onChange={e => onChange("title", e.target.value)}
          placeholder="T-shirt à manches courtes"
        />
      </Box>
      <Box mb={2}>
        <Typography fontSize={15} fontWeight={500} mb={0.5}>Description</Typography>
        <Box sx={{ border: '2px solid', borderColor: 'primary.main', borderRadius: 2, overflow: 'hidden', background: 'white', minHeight: 120 }}>
          <SunEditor
            setContents={description}
            onChange={val => onChange("description", val)}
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
            <Button
              variant="contained"
              color="inherit"
              startIcon={<CloudUploadIcon />}
              size="small"
              onClick={() => fileInputRef.current?.click()}
            >
              Importer
            </Button>
            <Button variant="text" startIcon={<InsertDriveFileIcon />} size="small">
              Sélectionner un fichier existant
            </Button>
          </Box>
          <input
            type="file"
            multiple
            hidden
            ref={fileInputRef}
            onChange={handleFileChange}
          />
          {/* Aperçu des images sélectionnées */}
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 1 }}>
            {images && images.map((img, idx) => (
              <Box key={idx} sx={{ width: 60, height: 60, borderRadius: 1, overflow: 'hidden', border: '1px solid #eee', bgcolor: '#fafafa' }}>
                <img
                  src={typeof img === "string" ? img : URL.createObjectURL(img)}
                  alt="media"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  loading="lazy"
                />
              </Box>
            ))}
          </Box>
          <Typography fontSize={13} color="text.secondary" align="center" mt={1}>
            Accepte les images, les vidéos ou les modèles 3D
          </Typography>
        </Box>
      </Box>
      <Box mb={1}>
        <Typography fontSize={15} fontWeight={500} mb={0.5}>Catégorie</Typography>
        <FormControl fullWidth size="small" sx={{ mb: 2 }}>
          <InputLabel>Choisir une catégorie de produits</InputLabel>
          <Select
            value={category}
            label="Choisir une catégorie de produits"
            onChange={e => {
              onChange("category", e.target.value)
              onChange("subcategory", "") // reset subcategory
            }}
            disabled={loading}
          >
            <MenuItem value="">Choisir une catégorie de produits</MenuItem>
            {categories.map((cat: any) => (
              <MenuItem key={cat._id} value={cat._id}>{cat.name}</MenuItem>
            ))}
          </Select>
        </FormControl>
        {subcategories.length > 0 && (
          <FormControl fullWidth size="small">
            <InputLabel>Choisir une sous-catégorie</InputLabel>
            <Select
              value={subcategory || ""}
              label="Choisir une sous-catégorie"
              onChange={e => onChange("subcategory", e.target.value)}
            >
              <MenuItem value="">Choisir une sous-catégorie</MenuItem>
              {subcategories.map((sub: any) => (
                <MenuItem key={sub._id} value={sub._id}>{sub.name}</MenuItem>
              ))}
            </Select>
          </FormControl>
        )}
      </Box>
      <Typography fontSize={13} color="text.secondary" mt={0.5}>
        Détermine les taux de taxation et ajoute des champs méta pour améliorer la recherche, les filtres et les ventes multicanaux
      </Typography>
    </Box>
  )
}