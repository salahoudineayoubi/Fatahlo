import React from "react";
import { Box, Typography, Button, TextField } from "@mui/material";
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';

type Variant = { name: string; value: string; editing?: boolean };
type VariantesProps = {
  value: Variant[];
  onChange: (variants: Variant[]) => void;
};

const Variantes: React.FC<VariantesProps> = ({ value, onChange }) => {
  const editing = value.some(opt => opt.editing);

  const handleAddOption = () => {
    onChange([...value, { name: '', value: '', editing: true }]);
  };

  const handleChange = (idx: number, field: 'name' | 'value', fieldValue: string) => {
    onChange(value.map((opt, i) => i === idx ? { ...opt, [field]: fieldValue } : opt));
  };

  const handleDone = (idx: number) => {
    onChange(value.map((opt, i) => i === idx ? { ...opt, editing: false } : opt));
  };

  const handleEdit = (idx: number) => {
    onChange(value.map((opt, i) => i === idx ? { ...opt, editing: true } : opt));
  };

  const handleRemove = (idx: number) => {
    onChange(value.filter((_, i) => i !== idx));
  };

  return (
    <Box sx={{ bgcolor: 'background.paper', borderRadius: 3, p: 2, maxWidth: 700, mx: 'auto', mt: 2, boxShadow: 0, border: '1px solid', borderColor: 'divider' }}>
      <Typography fontWeight={600} mb={2}>Variantes</Typography>
      {value.length === 0 ? (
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
          {value.map((opt, idx) => (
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
};

export default Variantes;