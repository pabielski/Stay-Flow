import { useState } from "react";
import { Button, Container, Stack, Typography } from "@mui/material";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import { UsersList } from "../features/users/components/UsersList";
import { UserFormDialog } from "../features/users/components/UserFormDialog";

export function UsersPage() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <Container sx={{ mt: 4 }}>
      <Stack
        direction="row"
        sx={{ justifyContent: "space-between", alignItems: "center", mb: 2 }}
      >
        <Typography variant="h4" component="h1">
          Użytkownicy
        </Typography>
        <Button
          variant="contained"
          startIcon={<PersonAddIcon />}
          onClick={() => setIsFormOpen(true)}
        >
          Dodaj użytkownika
        </Button>
      </Stack>

      <UsersList />

      <UserFormDialog open={isFormOpen} onClose={() => setIsFormOpen(false)} />
    </Container>
  );
}
