import { yupResolver } from "@hookform/resolvers/yup";
import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
} from "@mui/material";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { FormTextField } from "../../../components/form/FormTextField";
import { useCreateGuest } from "../hooks/useCreateGuest";
import { useUpdateGuest } from "../hooks/useUpdateGuest";
import type { Guest, UpdateGuestRequest } from "../types/guest";
import { guestSchema, type GuestFormValues } from "../validation/guestSchema";
import { DiscardChangesDialog } from "../../../components/DiscardChangesDialog";
import { useCloseGuard } from "../../../hooks/useCloseGuard";
type GuestFormDialogProps = {
  open: boolean;
  hotelId: number | null;
  guest: Guest | null; // null = create mode
  onClose: () => void;
  onCreated?: (guest: Guest) => void;
};

const emptyValues: GuestFormValues = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
};

function fromGuest(guest: Guest): GuestFormValues {
  return {
    firstName: guest.firstName,
    lastName: guest.lastName,
    email: guest.email ?? "",
    phone: guest.phone ?? "",
  };
}

function toRequest(values: GuestFormValues): UpdateGuestRequest {
  const email = values.email.trim();
  const phone = values.phone.trim();

  return {
    firstName: values.firstName.trim(),
    lastName: values.lastName.trim(),
    email: email === "" ? null : email,
    phone: phone === "" ? null : phone,
  };
}

export function GuestFormDialog({
  open,
  hotelId,
  guest,
  onClose,
  onCreated,
}: GuestFormDialogProps) {
  const isEdit = guest !== null;
  const createGuest = useCreateGuest();
  const updateGuest = useUpdateGuest();
  const activeMutation = isEdit ? updateGuest : createGuest;

  const {
    control,
    handleSubmit,
    reset,
    formState: { isDirty },
  } = useForm<GuestFormValues>({
    resolver: yupResolver(guestSchema),
    defaultValues: emptyValues,
  });

  useEffect(() => {
    if (open) {
      reset(guest !== null ? fromGuest(guest) : emptyValues);
    }
  }, [open, guest, reset]);

  function handleClose() {
    createGuest.reset();
    updateGuest.reset();
    onClose();
  }
  const closeGuard = useCloseGuard(isDirty, handleClose);
  function onSubmit(values: GuestFormValues) {
    const request = toRequest(values);

    if (guest !== null) {
      updateGuest.mutate({ id: guest.id, request }, { onSuccess: handleClose });
      return;
    }

    if (hotelId === null) {
      return;
    }
    createGuest.mutate(
      { ...request, hotelId },
      {
        onSuccess: (createdGuest) => {
          if (onCreated) {
            onCreated(createdGuest);
          }
          handleClose();
        },
      },
    );
  }

  return (
    <>
      <Dialog
        open={open}
        onClose={closeGuard.handleDialogClose}
        fullWidth
        maxWidth="sm"
      >
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <DialogTitle>{isEdit ? "Edycja gościa" : "Nowy gość"}</DialogTitle>
          <DialogContent>
            <Stack spacing={2} sx={{ mt: 1 }}>
              {activeMutation.isError && (
                <Alert severity="error">{activeMutation.error.message}</Alert>
              )}
              <FormTextField
                name="firstName"
                control={control}
                label="Imię"
                required
              />
              <FormTextField
                name="lastName"
                control={control}
                label="Nazwisko"
                required
              />
              <FormTextField
                name="email"
                control={control}
                label="E-mail"
                type="email"
              />
              <FormTextField name="phone" control={control} label="Telefon" />
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={closeGuard.requestClose}>Anuluj</Button>
            <Button
              type="submit"
              variant="contained"
              disabled={activeMutation.isPending}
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
