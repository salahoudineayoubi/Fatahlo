import React, { useState } from "react"
import {
  Box, Typography, Button, TextField, Paper, IconButton, List, ListItem, ListItemText,
  ListItemSecondaryAction, CircularProgress, useTheme, Dialog, DialogTitle, DialogContent, DialogActions
} from "@mui/material"
import DeleteIcon from "@mui/icons-material/Delete"
import EditIcon from "@mui/icons-material/Edit"
import { useQuery, useMutation } from "@apollo/client"
import {
  GET_CATEGORIES, CREATE_CATEGORY, DELETE_CATEGORY, UPDATE_CATEGORY,
  CREATE_SUBCATEGORY, DELETE_SUBCATEGORY, UPDATE_SUBCATEGORY
} from "../../../api/apollo/endpoints/category"
import { uploadToCloudinary } from "../../../utils/upload/cloudinary"
import {
  paperStyle, listPaperStyle, categoryItemStyle, subCategoryBoxStyle,
  subCategoryTitleStyle, subCategoryInputStyle, addSubBtnStyle, iconBtnStyle
} from "./styles"

export default function AdminCategoriesPage() {
  const theme = useTheme()
  const { data, loading, refetch } = useQuery(GET_CATEGORIES)
  const [createCategory] = useMutation(CREATE_CATEGORY)
  const [deleteCategory] = useMutation(DELETE_CATEGORY)
  const [updateCategory] = useMutation(UPDATE_CATEGORY)
  const [createSubcategory] = useMutation(CREATE_SUBCATEGORY)
  const [deleteSubcategory] = useMutation(DELETE_SUBCATEGORY)
  const [updateSubcategory] = useMutation(UPDATE_SUBCATEGORY)

  const [name, setName] = useState("")
  const [image, setImage] = useState<File | null>(null)
  const [uploading, setUploading] = useState(false)
  const [subName, setSubName] = useState<{ [catId: string]: string }>({})
  const [subLoading, setSubLoading] = useState<{ [catId: string]: boolean }>({})

  // Edit state
  const [editCat, setEditCat] = useState<any>(null)
  const [editCatName, setEditCatName] = useState("")
  const [editCatImage, setEditCatImage] = useState<File | null>(null)
  const [editCatUploading, setEditCatUploading] = useState(false)

  const [editSub, setEditSub] = useState<{ catId: string, sub: any } | null>(null)
  const [editSubName, setEditSubName] = useState("")

  // CREATE
  const handleAdd = async () => {
    if (!name || !image) return
    setUploading(true)
    try {
      const imageUrl = await uploadToCloudinary(image)
      await createCategory({ variables: { name, image: imageUrl } })
      setName("")
      setImage(null)
      refetch()
    } finally {
      setUploading(false)
    }
  }

  // UPDATE CATEGORY
  const handleUpdateCat = async () => {
    setEditCatUploading(true)
    try {
      let imageUrl = editCat.image
      if (editCatImage) imageUrl = await uploadToCloudinary(editCatImage)
      await updateCategory({ variables: { id: editCat._id, name: editCatName, image: imageUrl } })
      setEditCat(null)
      setEditCatName("")
      setEditCatImage(null)
      refetch()
    } finally {
      setEditCatUploading(false)
    }
  }

  // CREATE SUBCATEGORY
  const handleAddSub = async (catId: string) => {
    if (!subName[catId]) return
    setSubLoading(l => ({ ...l, [catId]: true }))
    try {
      await createSubcategory({ variables: { categoryId: catId, name: subName[catId] } })
      setSubName({ ...subName, [catId]: "" })
      refetch()
    } finally {
      setSubLoading(l => ({ ...l, [catId]: false }))
    }
  }

  // UPDATE SUBCATEGORY
  const handleUpdateSub = async () => {
    if (!editSub) return
    setSubLoading(l => ({ ...l, [editSub.catId]: true }))
    try {
      await updateSubcategory({ variables: { id: editSub.sub._id, name: editSubName } })
      setEditSub(null)
      setEditSubName("")
      refetch()
    } finally {
      setSubLoading(l => ({ ...l, [editSub.catId]: false }))
    }
  }

  return (
    <Box sx={{ maxWidth: 600, mx: "auto", mt: 4 }}>
      {/* Ajout catégorie */}
      <Paper sx={paperStyle}>
        <Typography variant="h6" fontWeight={700} mb={2}>Ajouter une catégorie</Typography>
        <TextField
          label="Nom"
          value={name}
          onChange={e => setName(e.target.value)}
          fullWidth
          size="small"
          sx={{ mb: 2 }}
        />
        <Box sx={{ display: "flex", gap: 2, alignItems: "center", mb: 2 }}>
          <Button
            variant="contained"
            component="label"
            sx={{
              bgcolor: theme.palette.primary.main,
              color: theme.palette.primary.contrastText,
              fontWeight: 700,
              borderRadius: 2,
              px: 2,
              boxShadow: 0,
              "&:hover": { bgcolor: theme.palette.primary.dark }
            }}
          >
            {image ? "Image sélectionnée" : "Choisir une image"}
            <input
              type="file"
              accept="image/*"
              hidden
              onChange={e => {
                if (e.target.files && e.target.files[0]) setImage(e.target.files[0])
              }}
            />
          </Button>
          {image && (
            <Typography fontSize={13} color="text.secondary">{image.name}</Typography>
          )}
          <Button
            variant="contained"
            onClick={handleAdd}
            disabled={!name || !image || uploading}
            sx={{
              bgcolor: theme.palette.grey[800],
              color: theme.palette.grey[100],
              fontWeight: 600,
              borderRadius: 2,
              px: 2,
              boxShadow: 0,
              "&:hover": { bgcolor: theme.palette.grey[700] }
            }}
          >
            {uploading ? <CircularProgress size={22} color="inherit" /> : "Ajouter"}
          </Button>
        </Box>
      </Paper>

      {/* Liste catégories */}
      <Paper sx={listPaperStyle}>
        <Typography variant="h6" fontWeight={700} mb={2}>Liste des catégories</Typography>
        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
            <CircularProgress />
          </Box>
        ) : (
          <List>
            {data?.categories?.map((cat: any) => (
              <Box key={cat._id} sx={{ mb: 3 }}>
                <ListItem divider sx={categoryItemStyle}>
                  <ListItemText
                    primary={cat.name}
                    secondary={
                      cat.image && (
                        <img
                          src={cat.image}
                          alt={cat.name}
                          style={{ height: 30, borderRadius: 6, marginTop: 4 }}
                          loading="lazy"
                        />
                      )
                    }
                  />
                  <ListItemSecondaryAction>
                    <IconButton edge="end" color="primary" sx={iconBtnStyle} onClick={() => {
                      setEditCat(cat)
                      setEditCatName(cat.name)
                      setEditCatImage(null)
                    }}>
                      <EditIcon />
                    </IconButton>
                    <IconButton edge="end" color="error" sx={iconBtnStyle} onClick={() => {
                      deleteCategory({ variables: { id: cat._id } }).then(refetch)
                    }}>
                      <DeleteIcon />
                    </IconButton>
                  </ListItemSecondaryAction>
                </ListItem>
                {/* Sous-catégories */}
                <Box sx={subCategoryBoxStyle}>
                  <Typography sx={subCategoryTitleStyle}>Sous-catégories</Typography>
                  <List dense>
                    {cat.subcategories?.map((sub: any) => (
                      <ListItem key={sub._id} sx={{ pl: 0 }}>
                        <ListItemText primary={sub.name} />
                        <ListItemSecondaryAction>
                          <IconButton edge="end" color="primary" sx={iconBtnStyle} onClick={() => {
                            setEditSub({ catId: cat._id, sub })
                            setEditSubName(sub.name)
                          }}>
                            <EditIcon fontSize="small" />
                          </IconButton>
                          <IconButton edge="end" color="error" sx={iconBtnStyle} onClick={() => {
                            deleteSubcategory({ variables: { id: sub._id } }).then(refetch)
                          }}>
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </ListItemSecondaryAction>
                      </ListItem>
                    ))}
                  </List>
                  <Box sx={{ display: "flex", gap: 1, mt: 1 }}>
                    <TextField
                      size="small"
                      label="Nom sous-catégorie"
                      value={subName[cat._id] || ""}
                      onChange={e => setSubName({ ...subName, [cat._id]: e.target.value })}
                      sx={subCategoryInputStyle}
                    />
                    <Button
                      variant="contained"
                      size="small"
                      onClick={() => handleAddSub(cat._id)}
                      disabled={!subName[cat._id] || subLoading[cat._id]}
                      sx={addSubBtnStyle}
                    >
                      {subLoading[cat._id] ? <CircularProgress size={18} color="inherit" /> : "Ajouter"}
                    </Button>
                  </Box>
                </Box>
              </Box>
            ))}
          </List>
        )}
      </Paper>

      {/* Dialog édition catégorie */}
      <Dialog open={!!editCat} onClose={() => setEditCat(null)}>
        <DialogTitle>Modifier la catégorie</DialogTitle>
        <DialogContent>
          <TextField
            label="Nom"
            value={editCatName}
            onChange={e => setEditCatName(e.target.value)}
            fullWidth
            sx={{ mb: 2 }}
          />
          <Button
            variant="contained"
            component="label"
            sx={{ mb: 2 }}
          >
            {editCatImage ? "Image sélectionnée" : "Changer l'image"}
            <input
              type="file"
              accept="image/*"
              hidden
              onChange={e => {
                if (e.target.files && e.target.files[0]) setEditCatImage(e.target.files[0])
              }}
            />
          </Button>
          {editCatImage && (
            <Typography fontSize={13} color="text.secondary">{editCatImage.name}</Typography>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditCat(null)}>Annuler</Button>
          <Button
            variant="contained"
            onClick={handleUpdateCat}
            disabled={!editCatName || editCatUploading}
          >
            {editCatUploading ? <CircularProgress size={18} color="inherit" /> : "Enregistrer"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Dialog édition sous-catégorie */}
      <Dialog open={!!editSub} onClose={() => setEditSub(null)}>
        <DialogTitle>Modifier la sous-catégorie</DialogTitle>
        <DialogContent>
          <TextField
            label="Nom"
            value={editSubName}
            onChange={e => setEditSubName(e.target.value)}
            fullWidth
            sx={{ mb: 2 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditSub(null)}>Annuler</Button>
          <Button
            variant="contained"
            onClick={handleUpdateSub}
            disabled={!editSubName || subLoading[editSub?.catId || ""]}
          >
            {subLoading[editSub?.catId || ""] ? <CircularProgress size={18} color="inherit" /> : "Enregistrer"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}