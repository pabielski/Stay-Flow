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
import { useRoomTypes } from "../../roomtypes/hooks/useRoomTypes";
import { roomSchema, type RoomFormValues } from "../validation/roomSchema";
import type { Room, UpdateRoomRequest } from "../types/room";
import { useCreateRoom } from "../hooks/useCreateRoom";
import { useUpdateRoom } from "../hooks/useUpdateRoom";
import { DiscardChangesDialog } from "../../../components/DiscardChangesDialog";
import { useCloseGuard } from "../../../hooks/useCloseGuard";
type RoomFormDialogProps = {
  open: boolean;
  onClose: () => void;
  hotelId: number;
  room?: Room | null;
};

const emptyValues: RoomFormValues = {
  roomTypeId: "",
  number: "",
  floor: 0,
  notes: "",
};

function fromRoom(room: Room): RoomFormValues {
  return {
    roomTypeId: String(room.roomTypeId),
    number: room.number,
    floor: room.floor,
    notes: room.notes ?? "",
  };
}

function toRequest(values: RoomFormValues): UpdateRoomRequest {
  return {
    roomTypeId: Number(values.roomTypeId),
    number: values.number,
    floor: values.floor,
    notes: values.notes || null,
  };
}

export function RoomFormDialog({
  open,
  onClose,
  hotelId,
  room,
}: RoomFormDialogProps) {
  const isEdit = !!room;

  const {
    control,
    handleSubmit,
    reset,
    formState: { isDirty },
  } = useForm<RoomFormValues>({
    resolver: yupResolver(roomSchema),
    defaultValues: emptyValues,
  });

  const { roomTypes: activeRoomTypes } = useRoomTypes(hotelId, {
    includeInactive: false,
  });

  const createRoom = useCreateRoom();
  const updateRoom = useUpdateRoom();
  const activeMutation = isEdit ? updateRoom : createRoom;

  useEffect(() => {
    if (open) {
      reset(room ? fromRoom(room) : emptyValues);
    }
  }, [open, room, reset]);

  const handleClose = () => {
    createRoom.reset();
    updateRoom.reset();
    onClose();
  };
  const closeGuard = useCloseGuard(isDirty, handleClose);
  const onSubmit = (values: RoomFormValues) => {
    const request = toRequest(values);

    if (room) {
      updateRoom.mutate({ id: room.id, request }, { onSuccess: handleClose });
    } else {
      createRoom.mutate({ ...request, hotelId }, { onSuccess: handleClose });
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
          <DialogTitle>{isEdit ? "Edycja pokoju" : "Nowy pokój"}</DialogTitle>

          <DialogContent>
            <Stack spacing={2} sx={{ mt: 1 }}>
              {activeMutation.error && (
                <Alert severity="error">{activeMutation.error.message}</Alert>
              )}

              <FormTextField
                control={control}
                name="number"
                label="Numer pokoju"
                required
              />

              <FormTextField
                control={control}
                name="floor"
                label="Piętro"
                type="number"
                required
              />

              <FormTextField
                control={control}
                name="roomTypeId"
                label="Typ pokoju"
                select
                required
              >
                {activeRoomTypes.map((roomType) => (
                  <MenuItem key={roomType.id} value={String(roomType.id)}>
                    {roomType.name}
                  </MenuItem>
                ))}
              </FormTextField>

              <FormTextField
                control={control}
                name="notes"
                label="Notatki"
                multiline
                minRows={2}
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
