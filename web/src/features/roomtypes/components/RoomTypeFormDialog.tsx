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
  Stack,
} from "@mui/material";
import { FormTextField } from "../../../components/form/FormTextField";
import {
  roomTypeSchema,
  type RoomTypeFormValues,
} from "../validation/roomTypeSchema";
import type { RoomType, UpdateRoomTypeRequest } from "../types/roomTypes";
import { useCreateRoomType } from "../hooks/useCreateRoomType";
import { useUpdateRoomType } from "../hooks/useUpdateRoomType";
import { DiscardChangesDialog } from "../../../components/DiscardChangesDialog";
import { useCloseGuard } from "../../../hooks/useCloseGuard";
type RoomTypeFormDialogProps = {
  open: boolean;
  onClose: () => void;
  hotelId: number | null;
  roomType?: RoomType | null;
};

const emptyValues: RoomTypeFormValues = {
  name: "",
  description: "",
  maxOccupancy: 2,
  sizeM2: 20,
  pricePerNight: 0,
};

function fromRoomType(roomType: RoomType): RoomTypeFormValues {
  return {
    name: roomType.name,
    description: roomType.description ?? "",
    maxOccupancy: roomType.maxOccupancy,
    sizeM2: roomType.sizeM2,
    pricePerNight: roomType.pricePerNight,
  };
}

function toRequest(values: RoomTypeFormValues): UpdateRoomTypeRequest {
  return {
    name: values.name,
    description: values.description || null,
    maxOccupancy: values.maxOccupancy,
    sizeM2: values.sizeM2,
    pricePerNight: values.pricePerNight,
  };
}

export function RoomTypeFormDialog({
  open,
  onClose,
  hotelId,
  roomType,
}: RoomTypeFormDialogProps) {
  const isEdit = !!roomType;

  const {
    control,
    handleSubmit,
    reset,
    formState: { isDirty },
  } = useForm<RoomTypeFormValues>({
    resolver: yupResolver(roomTypeSchema),
    defaultValues: emptyValues,
  });

  const createRoomType = useCreateRoomType();
  const updateRoomType = useUpdateRoomType();
  const activeMutation = isEdit ? updateRoomType : createRoomType;

  useEffect(() => {
    if (open) {
      reset(roomType ? fromRoomType(roomType) : emptyValues);
    }
  }, [open, roomType, reset]);

  const handleClose = () => {
    createRoomType.reset();
    updateRoomType.reset();
    onClose();
  };
  const closeGuard = useCloseGuard(isDirty, handleClose);
  const onSubmit = (values: RoomTypeFormValues) => {
    const request = toRequest(values);

    if (roomType) {
      updateRoomType.mutate(
        { id: roomType.id, request },
        { onSuccess: handleClose },
      );
    } else if (hotelId !== null) {
      createRoomType.mutate(
        { ...request, hotelId },
        { onSuccess: handleClose },
      );
    }
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={closeGuard.handleDialogClose}
        fullWidth
        maxWidth="sm"
      >
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <DialogTitle>
            {isEdit ? "Edycja typu pokoju" : "Nowy typ pokoju"}
          </DialogTitle>

          <DialogContent>
            <Stack spacing={2} sx={{ mt: 1 }}>
              {activeMutation.error && (
                <Alert severity="error">{activeMutation.error.message}</Alert>
              )}

              <FormTextField
                control={control}
                name="name"
                label="Nazwa"
                required
              />
              <FormTextField
                control={control}
                name="description"
                label="Opis"
                multiline
                minRows={2}
              />
              <FormTextField
                control={control}
                name="maxOccupancy"
                label="Liczba osób"
                type="number"
                required
              />
              <FormTextField
                control={control}
                name="sizeM2"
                label="Metraż (m²)"
                type="number"
                required
              />
              <FormTextField
                control={control}
                name="pricePerNight"
                label="Cena za noc (zł)"
                type="number"
                required
              />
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
