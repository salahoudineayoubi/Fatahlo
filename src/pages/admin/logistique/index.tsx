import React, { useState } from "react";
import {
  Box,
  Typography,
  Tabs,
  Tab,
  TextField,
  Button,
  Paper,
  Alert,
  CircularProgress,
} from "@mui/material";
import { useMutation } from "@apollo/client";
import {
  CJ_FREIGHT_CALCULATE,
  CJ_FREIGHT_CALCULATE_TIP,
} from "../../../api/apollo/endpoints/cj/products";

const TAB_LIST = [
  { key: "calculate", label: "Calcul du fret" },
  { key: "tip", label: "Conseil de calcul du fret" },
];

export default function LogistiquePage() {
  const [activeTab, setActiveTab] = useState("calculate");

  // State pour Calcul du fret
  const [calcInput, setCalcInput] = useState({
    fromCountry: "",
    toCountry: "",
    weight: "",
    length: "",
    width: "",
    height: "",
  });
  const [calcResult, setCalcResult] = useState<any>(null);

  // State pour Conseil de calcul du fret
  const [tipInput, setTipInput] = useState({
    fromCountry: "",
    toCountry: "",
    weight: "",
    length: "",
    width: "",
    height: "",
  });
  const [tipResult, setTipResult] = useState<any>(null);

  // Mutations
  const [freightCalculate, { loading: loadingCalc, error: errorCalc }] = useMutation(CJ_FREIGHT_CALCULATE, {
    onCompleted: (res) => setCalcResult(res?.cjFreightCalculate),
  });

  const [freightCalculateTip, { loading: loadingTip, error: errorTip }] = useMutation(CJ_FREIGHT_CALCULATE_TIP, {
    onCompleted: (res) => setTipResult(res?.cjFreightCalculateTip),
  });

  // Handlers
  const handleCalcSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCalcResult(null);
    freightCalculate({
      variables: {
        input: {
          fromCountry: calcInput.fromCountry,
          toCountry: calcInput.toCountry,
          weight: parseFloat(calcInput.weight),
          length: parseFloat(calcInput.length),
          width: parseFloat(calcInput.width),
          height: parseFloat(calcInput.height),
        },
      },
    });
  };

  const handleTipSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTipResult(null);
    freightCalculateTip({
      variables: {
        input: {
          fromCountry: tipInput.fromCountry,
          toCountry: tipInput.toCountry,
          weight: parseFloat(tipInput.weight),
          length: parseFloat(tipInput.length),
          width: parseFloat(tipInput.width),
          height: parseFloat(tipInput.height),
        },
      },
    });
  };

  return (
    <Box sx={{ p: { xs: 2, sm: 3 }, width: "100%" }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 600 }}>
        Logistique CJ
      </Typography>
      <Tabs
        value={activeTab}
        onChange={(_, val) => setActiveTab(val)}
        variant="fullWidth"
        textColor="primary"
        indicatorColor="primary"
        sx={{
          mb: 3,
          borderBottom: "1px solid #eee",
          "& .MuiTab-root": { fontWeight: 500 },
        }}
      >
        {TAB_LIST.map((tab) => (
          <Tab key={tab.key} value={tab.key} label={tab.label} />
        ))}
      </Tabs>

      {/* Tab Calcul du fret */}
      {activeTab === "calculate" && (
        <Paper sx={{ p: 3, maxWidth: 500 }}>
          <Typography variant="h6" mb={2}>Calcul du fret</Typography>
          <form onSubmit={handleCalcSubmit}>
            <TextField
              label="Pays d'origine"
              value={calcInput.fromCountry}
              onChange={e => setCalcInput({ ...calcInput, fromCountry: e.target.value })}
              required fullWidth sx={{ mb: 2 }}
            />
            <TextField
              label="Pays de destination"
              value={calcInput.toCountry}
              onChange={e => setCalcInput({ ...calcInput, toCountry: e.target.value })}
              required fullWidth sx={{ mb: 2 }}
            />
            <TextField
              label="Poids (kg)"
              value={calcInput.weight}
              onChange={e => setCalcInput({ ...calcInput, weight: e.target.value })}
              required fullWidth sx={{ mb: 2 }}
            />
            <TextField
              label="Longueur (cm)"
              value={calcInput.length}
              onChange={e => setCalcInput({ ...calcInput, length: e.target.value })}
              required fullWidth sx={{ mb: 2 }}
            />
            <TextField
              label="Largeur (cm)"
              value={calcInput.width}
              onChange={e => setCalcInput({ ...calcInput, width: e.target.value })}
              required fullWidth sx={{ mb: 2 }}
            />
            <TextField
              label="Hauteur (cm)"
              value={calcInput.height}
              onChange={e => setCalcInput({ ...calcInput, height: e.target.value })}
              required fullWidth sx={{ mb: 2 }}
            />
            <Button type="submit" variant="contained" disabled={loadingCalc}>
              {loadingCalc ? <CircularProgress size={20} /> : "Calculer"}
            </Button>
          </form>
          {errorCalc && <Alert severity="error" sx={{ mt: 2 }}>{errorCalc.message}</Alert>}
          {calcResult && (
            <Box sx={{ mt: 2 }}>
              <Typography variant="subtitle1">Résultat :</Typography>
              <pre style={{ fontSize: 13, background: "#f7f7f7", padding: 10, borderRadius: 4 }}>
                {JSON.stringify(calcResult, null, 2)}
              </pre>
            </Box>
          )}
        </Paper>
      )}

      {/* Tab Conseil de calcul du fret */}
      {activeTab === "tip" && (
        <Paper sx={{ p: 3, maxWidth: 500 }}>
          <Typography variant="h6" mb={2}>Conseil de calcul du fret</Typography>
          <form onSubmit={handleTipSubmit}>
            <TextField
              label="Pays d'origine"
              value={tipInput.fromCountry}
              onChange={e => setTipInput({ ...tipInput, fromCountry: e.target.value })}
              required fullWidth sx={{ mb: 2 }}
            />
            <TextField
              label="Pays de destination"
              value={tipInput.toCountry}
              onChange={e => setTipInput({ ...tipInput, toCountry: e.target.value })}
              required fullWidth sx={{ mb: 2 }}
            />
            <TextField
              label="Poids (kg)"
              value={tipInput.weight}
              onChange={e => setTipInput({ ...tipInput, weight: e.target.value })}
              required fullWidth sx={{ mb: 2 }}
            />
            <TextField
              label="Longueur (cm)"
              value={tipInput.length}
              onChange={e => setTipInput({ ...tipInput, length: e.target.value })}
              required fullWidth sx={{ mb: 2 }}
            />
            <TextField
              label="Largeur (cm)"
              value={tipInput.width}
              onChange={e => setTipInput({ ...tipInput, width: e.target.value })}
              required fullWidth sx={{ mb: 2 }}
            />
            <TextField
              label="Hauteur (cm)"
              value={tipInput.height}
              onChange={e => setTipInput({ ...tipInput, height: e.target.value })}
              required fullWidth sx={{ mb: 2 }}
            />
            <Button type="submit" variant="contained" disabled={loadingTip}>
              {loadingTip ? <CircularProgress size={20} /> : "Calculer"}
            </Button>
          </form>
          {errorTip && <Alert severity="error" sx={{ mt: 2 }}>{errorTip.message}</Alert>}
          {tipResult && (
            <Box sx={{ mt: 2 }}>
              <Typography variant="subtitle1">Résultat :</Typography>
              <pre style={{ fontSize: 13, background: "#f7f7f7", padding: 10, borderRadius: 4 }}>
                {JSON.stringify(tipResult, null, 2)}
              </pre>
            </Box>
          )}
        </Paper>
      )}
    </Box>
  );
}