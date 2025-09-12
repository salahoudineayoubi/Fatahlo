import React from "react";
import { Box, Typography, Paper, Table, TableHead, TableRow, TableCell, TableBody } from "@mui/material";
import useTranslate from "@hooks/use_translate";
import EmptyState from "@components/empty_state";

const users: any[] = []; // Remplace par les données de l'API plus tard

const UsersPage: React.FC = () => {
  const t = useTranslate();

  return (
    <Box sx={{ bgcolor: "background.default", minHeight: "100vh", p: { xs: 2, md: 4 } }}>
      <Typography variant="h6" fontWeight={700} sx={{ mb: 3 }}>
        👤 {t.translate("clients", "Clients")}
      </Typography>
      <Paper sx={{ p: 4, mb: 3 }}>
        {users.length === 0 ? (
          <EmptyState
            title="Aucun client trouvé"
            description="Il n’y a pas encore de clients dans votre boutique."
          />
        ) : (
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Nom</TableCell>
                <TableCell>Prénom</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Date d’inscription</TableCell>
                   <TableCell>Pays</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>{user.lastName}</TableCell>
                  <TableCell>{user.firstName}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.createdAt}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Paper>
    </Box>
  );
};

export default UsersPage;