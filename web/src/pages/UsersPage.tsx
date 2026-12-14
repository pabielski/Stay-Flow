import { useState } from "react";
import { Box, Button, Stack, Typography } from "@mui/material";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import { ConfirmDialog } from "../components/ConfirmDialog";
import { UserFormDialog } from "../features/users/components/UserFormDialog";
import { UsersList } from "../features/users/components/UsersList";
import { useActivateUser } from "../features/users/hooks/useActivateUser";
import { useDeactivateUser } from "../features/users/hooks/useDeactivateUser";
import type { User } from "../features/users/types/user";

export function UsersPage() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const [userToDeactivate, setUserToDeactivate] = useState<User | null>(null);
  const [userToActivate, setUserToActivate] = useState<User | null>(null);
  const deactivateUser = useDeactivateUser();
  const activateUser = useActivateUser();

  const openCreate = () => {
    setSelectedUser(null);
    setIsFormOpen(true);
  };

  const openEdit = (user: User) => {
    setSelectedUser(user);
    setIsFormOpen(true);
  };

  const closeDeactivate = () => {
    setUserToDeactivate(null);
    deactivateUser.reset();
  };

  const confirmDeactivate = () => {
    if (userToDeactivate === null) {
      return;
    }
    deactivateUser.mutate(userToDeactivate.id, { onSuccess: closeDeactivate });
  };

  const closeActivate = () => {
    setUserToActivate(null);
    activateUser.reset();
  };

  const confirmActivate = () => {
    if (userToActivate === null) {
      return;
    }
    activateUser.mutate(userToActivate.id, { onSuccess: closeActivate });
  };

  return (
    <Box>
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
          onClick={openCreate}
        >
          Dodaj użytkownika
        </Button>
      </Stack>

      <UsersList
        onEdit={openEdit}
        onDeactivate={setUserToDeactivate}
        onActivate={setUserToActivate}
      />

      {isFormOpen && (
        <UserFormDialog
          user={selectedUser}
          onClose={() => setIsFormOpen(false)}
        />
      )}

      <ConfirmDialog
        open={userToDeactivate !== null}
        title="Dezaktywacja użytkownika"
        message={`Czy na pewno chcesz dezaktywować konto „${userToDeactivate?.firstName} ${userToDeactivate?.lastName}”? Użytkownik nie będzie mógł się zalogować, ale jego dane i historia zostaną zachowane.`}
        confirmLabel="Dezaktywuj"
        onConfirm={confirmDeactivate}
        onClose={closeDeactivate}
        isPending={deactivateUser.isPending}
        error={deactivateUser.error?.message ?? null}
      />

      <ConfirmDialog
        open={userToActivate !== null}
        title="Aktywacja użytkownika"
        message={`Czy na pewno chcesz przywrócić konto „${userToActivate?.firstName} ${userToActivate?.lastName}”? Użytkownik znowu będzie mógł się zalogować.`}
        confirmLabel="Aktywuj"
        confirmColor="success"
        onConfirm={confirmActivate}
        onClose={closeActivate}
        isPending={activateUser.isPending}
        error={activateUser.error?.message ?? null}
      />
    </Box>
  );
}
