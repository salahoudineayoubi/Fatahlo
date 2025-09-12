import React, { useState } from "react";
import { Box, Typography, Button, TextField, IconButton } from "@mui/material";
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';

export default function Variantes() {
  const [options, setOptions] = useState<any[]>([]);
  const [editing, setEditing] = useState(false);

  const handleAddOption = () => {
    setOptions([...options, { name: '', value: '', editing: true }]);
    setEditing(true);
  };

  const handleChange = (idx: number, field: 'name' | 'value', value: string) => {
    setOptions(options.map((opt, i) => i === idx ? { ...opt, [field]: value } : opt));
  };

  const handleDone = (idx: number) => {
    setOptions(options.map((opt, i) => i === idx ? { ...opt, editing: false } : opt));
    setEditing(false);
  };

  const handleEdit = (idx: number) => {
    setOptions(options.map((opt, i) => i === idx ? { ...opt, editing: true } : opt));
    setEditing(true);
  };

  const handleRemove = (idx: number) => {
    setOptions(options.filter((_, i) => i !== idx));
    setEditing(false);
  };

  return (
    <Box sx={{ bgcolor: 'background.paper', borderRadius: 3, p: 2, maxWidth: 700, mx: 'auto', mt: 2, boxShadow: 0, border: '1px solid', borderColor: 'divider' }}>
      <Typography fontWeight={600} mb={2}>Variantes</Typography>
      {options.length === 0 ? (
        <Button
          startIcon={<AddCircleOutlineIcon />}
          variant="text"
          sx={{ color: 'text.secondary', fontWeight: 500, pl: 0 }}
          onClick={handleAddOption}
        >
          Ajouter des options comme la taille ou la couleur
        </Button>
      ) : (
        <>
          {options.map((opt, idx) => (
            <Box key={idx} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2, p: 2, mb: 2 }}>
              <Typography fontWeight={500} mb={1}>Nom de l’option</Typography>
              <TextField
                fullWidth
                size="small"
                value={opt.name}
                onChange={e => handleChange(idx, 'name', e.target.value)}
                placeholder="Taille"
                sx={{ mb: 2 }}
                disabled={!opt.editing}
              />
              <Typography fontWeight={500} mb={1}>Valeurs d’option</Typography>
              <TextField
                fullWidth
                size="small"
                value={opt.value}
                onChange={e => handleChange(idx, 'value', e.target.value)}
                placeholder="Moyen"
                sx={{ mb: 2 }}
                disabled={!opt.editing}
              />
              {opt.editing ? (
                <Box display="flex" justifyContent="space-between">
                  <Button color="error" onClick={() => handleRemove(idx)}>Supprimer</Button>
                  <Button variant="contained" onClick={() => handleDone(idx)}>Terminé</Button>
                </Box>
              ) : (
                <Box display="flex" justifyContent="flex-end">
                  <Button onClick={() => handleEdit(idx)}>Modifier</Button>
                </Box>
              )}
            </Box>
          ))}
          <Button
            startIcon={<AddCircleOutlineIcon />}
            variant="text"
            sx={{ color: 'text.secondary', fontWeight: 500, pl: 0 }}
            onClick={handleAddOption}
            disabled={editing}
          >
            Ajouter une autre option
          </Button>
        </>
      )}
    </Box>
  );
}
