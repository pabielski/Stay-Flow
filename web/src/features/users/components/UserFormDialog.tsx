import { useEffect } from "react";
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
import { useHotels } from "../../hotels/hooks/useHotels";
import { useCreateUser } from "../hooks/useCreateUser";
import { ROLE_NAMES } from "../roles";
import type { CreateUserRequest } from "../types/user";
import {
  createUserSchema,
  type CreateUserFormValues,
} from "../validation/userSchema";

type UserFormDialogProps = {
  open: boolean;
  onClose: () => void;
};

const emptyValues: CreateUserFormValues = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  hotelId: "",
  roles: [],
};

function toRequest(values: CreateUserFormValues): CreateUserRequest {
  return {
    firstName: values.firstName,
    lastName: values.lastName,
    email: values.email,
    password: values.password,
    hotelId: values.hotelId ? Number(values.hotelId) : null,
    roles: values.roles,
  };
}

export function UserFormDialog({ open, onClose }: UserFormDialogProps) {
  const { control, handleSubmit, reset } = useForm<CreateUserFormValues>({
    resolver: yupResolver(createUserSchema),
    defaultValues: emptyValues,
  });

  const { hotels } = useHotels({ includeInactive: false });
  const createUser = useCreateUser();

  useEffect(() => {
    if (open) {
      reset(emptyValues);
    }
  }, [open, reset]);

  const handleClose = () => {
    createUser.reset();
    onClose();
  };

  const onSubmit = (values: CreateUserFormValues) => {
    createUser.mutate(toRequest(values), { onSuccess: handleClose });
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <DialogTitle>Nowy użytkownik</DialogTitle>

        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            {createUser.error && (
              <Alert severity="error">{createUser.error.message}</Alert>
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
              required
            />
            <FormTextField
              control={control}
              name="password"
              label="Hasło tymczasowe"
              type="password"
              autoComplete="new-password"
              required
              helperText="Min. 8 znaków: mała i wielka litera, cyfra, znak specjalny."
            />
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
              slotProps={{
                select: {
                  multiple: true,
                  renderValue: (selected) => (selected as string[]).join(", "),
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
          <Button onClick={handleClose}>Anuluj</Button>
          <Button
            type="submit"
            variant="contained"
            loading={createUser.isPending}
          >
            Zapisz
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
