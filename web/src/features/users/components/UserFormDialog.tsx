import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  Stack,
} from "@mui/material";
import { FormTextField } from "../../../components/form/FormTextField";
import { useAuth } from "../../auth/hooks/useAuth";
import { useHotels } from "../../hotels/hooks/useHotels";
import { useCreateUser } from "../hooks/useCreateUser";
import { useUpdateUser } from "../hooks/useUpdateUser";
import { ROLE_NAMES } from "../roles";
import type { CreateUserRequest, UpdateUserRequest, User } from "../types/user";
import { userSchema, type UserFormValues } from "../validation/userSchema";
import { DiscardChangesDialog } from "../../../components/DiscardChangesDialog";
import { useCloseGuard } from "../../../hooks/useCloseGuard";
type UserFormDialogProps = {
  user: User | null;
  onClose: () => void;
};

const emptyValues: UserFormValues = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  hotelId: "",
  roles: [],
};

function toFormValues(user: User | null): UserFormValues {
  if (user === null) {
    return emptyValues;
  }

  return {
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    password: "",
    hotelId: user.hotelId !== null ? String(user.hotelId) : "",
    roles: user.roles,
  };
}

function toCreateRequest(values: UserFormValues): CreateUserRequest {
  return {
    firstName: values.firstName,
    lastName: values.lastName,
    email: values.email,
    password: values.password,
    hotelId: values.hotelId ? Number(values.hotelId) : null,
    roles: values.roles,
  };
}

function toUpdateRequest(values: UserFormValues): UpdateUserRequest {
  return {
    firstName: values.firstName,
    lastName: values.lastName,
    hotelId: values.hotelId ? Number(values.hotelId) : null,
    roles: values.roles,
  };
}

export function UserFormDialog({ user, onClose }: UserFormDialogProps) {
  const isEdit = user !== null;

  const { user: currentUser } = useAuth();
  const isOwnAccount = user !== null && currentUser?.userId === user.id;

  const {
    control,
    handleSubmit,
    formState: { isDirty },
  } = useForm<UserFormValues>({
    resolver: yupResolver(userSchema),
    defaultValues: toFormValues(user),
    context: { isEdit },
  });
  const closeGuard = useCloseGuard(isDirty, onClose);
  const { hotels } = useHotels({ includeInactive: false });
  const createUser = useCreateUser();
  const updateUser = useUpdateUser();
  const activeMutation = isEdit ? updateUser : createUser;

  const onSubmit = (values: UserFormValues) => {
    if (user !== null) {
      updateUser.mutate(
        { id: user.id, request: toUpdateRequest(values) },
        { onSuccess: onClose },
      );
      return;
    }

    createUser.mutate(toCreateRequest(values), { onSuccess: onClose });
  };

  return (
    <>
      <Dialog
        open
        onClose={closeGuard.handleDialogClose}
        fullWidth
        maxWidth="sm"
      >
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <DialogTitle>
            {isEdit ? "Edycja użytkownika" : "Nowy użytkownik"}
          </DialogTitle>

          <DialogContent>
            <Stack spacing={2} sx={{ mt: 1 }}>
              {activeMutation.error && (
                <Alert severity="error">{activeMutation.error.message}</Alert>
              )}

              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <FormTextField
                  control={control}
                  name="firstName"
                  label="Imię"
                  required
                />
                <FormTextField
                  control={control}
                  name="lastName"
                  label="Nazwisko"
                  required
                />
              </Stack>
              <FormTextField
                control={control}
                name="email"
                label="E-mail"
                type="email"
                autoComplete="off"
                required={!isEdit}
                disabled={isEdit}
                helperText={
                  isEdit
                    ? "E-mail jest loginem i nie można go zmienić."
                    : undefined
                }
              />
              {!isEdit && (
                <FormTextField
                  control={control}
                  name="password"
                  label="Hasło tymczasowe"
                  type="password"
                  autoComplete="new-password"
                  required
                  helperText="Min. 8 znaków: mała i wielka litera, cyfra, znak specjalny."
                />
              )}
              <FormTextField
                control={control}
                name="hotelId"
                label="Hotel"
                select
              >
                <MenuItem value="">Brak</MenuItem>
                {hotels.map((hotel) => (
                  <MenuItem key={hotel.id} value={String(hotel.id)}>
                    {hotel.name}
                  </MenuItem>
                ))}
              </FormTextField>
              <FormTextField
                control={control}
                name="roles"
                label="Role"
                select
                required
                disabled={isOwnAccount}
                helperText={
                  isOwnAccount
                    ? "Nie możesz zmienić ról własnego konta."
                    : undefined
                }
                slotProps={{
                  select: {
                    multiple: true,
                    renderValue: (selected) =>
                      (selected as string[]).join(", "),
                  },
                }}
              >
                {ROLE_NAMES.map((role) => (
                  <MenuItem key={role} value={role}>
                    {role}
                  </MenuItem>
                ))}
              </FormTextField>
            </Stack>
          </DialogContent>

          <DialogActions>
            <Button onClick={closeGuard.requestClose}>Anuluj</Button>
            <Button
              type="submit"
              variant="contained"
              loading={activeMutation.isPending}
            >
              Zapisz
            </Button>
          </DialogActions>
        </form>
      </Dialog>
      <DiscardChangesDialog
        open={closeGuard.isConfirmOpen}
        onDiscard={closeGuard.confirmDiscard}
        onCancel={closeGuard.cancelDiscard}
      />
    </>
  );
}
