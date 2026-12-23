import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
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
import { ConfirmDialog } from "../../../components/ConfirmDialog";
import { FormTextField } from "../../../components/form/FormTextField";
import { countNights, formatDate, getTodayIsoDate } from "../../../lib/dates";
import { GuestFormDialog } from "../../guests/components/GuestFormDialog";
import type { Guest } from "../../guests/types/guest";
import { useRooms } from "../../rooms/hooks/useRooms";
import { useRoomTypes } from "../../roomtypes/hooks/useRoomTypes";
import { useCreateStay } from "../hooks/useCreateStay";
import { useUpdateStay } from "../hooks/useUpdateStay";
import type { CreateStayRequest, Stay } from "../types/stay";
import { staySchema, type StayFormValues } from "../validation/staySchema";
import { GuestPicker } from "./GuestPicker";
import { DiscardChangesDialog } from "../../../components/DiscardChangesDialog";
import { useCloseGuard } from "../../../hooks/useCloseGuard";
type StayFormDialogProps = {
  open: boolean;
  onClose: () => void;
  hotelId: number;
  stay?: Stay | null;
};

type EditableFields = {
  guest: boolean;
  room: boolean;
  checkIn: boolean;
  checkOut: boolean;
};

const emptyValues: StayFormValues = {
  roomId: "",
  checkInDate: "",
  checkOutDate: "",
  notes: "",
};

function fromStay(stay: Stay): StayFormValues {
  return {
    roomId: String(stay.roomId),
    checkInDate: stay.checkInDate,
    checkOutDate: stay.checkOutDate,
    notes: stay.notes ?? "",
  };
}

function toRequest(values: StayFormValues, guestId: number): CreateStayRequest {
  const notes = values.notes.trim();
  return {
    roomId: Number(values.roomId),
    guestId,
    checkInDate: values.checkInDate,
    checkOutDate: values.checkOutDate,
    notes: notes === "" ? null : notes,
  };
}

function getEditableFields(stay: Stay | null, today: string): EditableFields {
  if (stay === null || stay.status === "expected") {
    return { guest: true, room: true, checkIn: true, checkOut: true };
  }
  if (stay.status === "checked_in") {
    return {
      guest: false,
      room: stay.checkInDate === today,
      checkIn: false,
      checkOut: true,
    };
  }
  return { guest: false, room: false, checkIn: false, checkOut: false };
}

function formatPrice(amount: number): string {
  return amount.toLocaleString("pl-PL", { style: "currency", currency: "PLN" });
}

function nightsLabel(nights: number): string {
  if (nights === 1) return "noc";
  const lastDigit = nights % 10;
  const lastTwoDigits = nights % 100;
  if (
    lastDigit >= 2 &&
    lastDigit <= 4 &&
    (lastTwoDigits < 12 || lastTwoDigits > 14)
  ) {
    return "noce";
  }
  return "nocy";
}

export function StayFormDialog({
  open,
  onClose,
  hotelId,
  stay = null,
}: StayFormDialogProps) {
  const isEdit = stay !== null;
  const today = getTodayIsoDate();
  const editable = getEditableFields(stay, today);

  const {
    control,
    handleSubmit,
    formState: { isDirty: isFormDirty },
  } = useForm<StayFormValues>({
    resolver: yupResolver(staySchema),
    defaultValues: stay ? fromStay(stay) : emptyValues,
  });

  const { rooms } = useRooms(hotelId, null);
  const roomOptions = rooms.filter(
    (room) =>
      (room.isActive && room.technicalStatus !== "out_of_order") ||
      room.id === stay?.roomId,
  );
  const { roomTypes } = useRoomTypes(hotelId, { includeInactive: true });

  const [selectedGuest, setSelectedGuest] = useState<Guest | null>(
    stay?.primaryGuest ?? null,
  );
  // The guest lives outside the form (useState), so RHF does not track it.
  const initialGuestId = stay?.primaryGuest?.id ?? null;
  const isGuestChanged = (selectedGuest?.id ?? null) !== initialGuestId;
  const closeGuard = useCloseGuard(isFormDirty || isGuestChanged, onClose);

  const [guestError, setGuestError] = useState<string | null>(null);
  const [isGuestFormOpen, setIsGuestFormOpen] = useState(false);
  const [pastDateRequest, setPastDateRequest] =
    useState<CreateStayRequest | null>(null);

  const createStay = useCreateStay();
  const updateStay = useUpdateStay();
  const activeMutation = isEdit ? updateStay : createStay;

  const roomId = useWatch({ control, name: "roomId" });
  const checkInDate = useWatch({ control, name: "checkInDate" });
  const checkOutDate = useWatch({ control, name: "checkOutDate" });

  const selectedRoom = rooms.find((room) => String(room.id) === roomId);
  const selectedRoomType = roomTypes.find(
    (type) => type.id === selectedRoom?.roomTypeId,
  );
  const roomChanged = stay !== null && roomId !== String(stay.roomId);
  const nights =
    checkInDate && checkOutDate ? countNights(checkInDate, checkOutDate) : 0;

  let pricePerNight: number | null = null;
  if (stay !== null && !roomChanged) {
    pricePerNight = stay.pricePerNight;
  } else if (selectedRoomType) {
    pricePerNight = selectedRoomType.pricePerNight;
  }

  let pricePreview: string | null = null;
  if (pricePerNight !== null && nights > 0) {
    pricePreview = `${nights} ${nightsLabel(nights)} × ${formatPrice(pricePerNight)} = ${formatPrice(nights * pricePerNight)}`;
  }

  const onlyNotesEditable =
    !editable.guest &&
    !editable.room &&
    !editable.checkIn &&
    !editable.checkOut;

  const saveStay = (request: CreateStayRequest) => {
    if (stay !== null) {
      updateStay.mutate({ id: stay.id, request }, { onSuccess: onClose });
      return;
    }
    createStay.mutate(request, { onSuccess: onClose });
  };

  const changeGuest = (guest: Guest | null) => {
    setSelectedGuest(guest);
    setGuestError(null);
  };

  const onSubmit = (values: StayFormValues) => {
    if (selectedGuest === null) {
      setGuestError("Wybierz gościa.");
      return;
    }

    const request = toRequest(values, selectedGuest.id);

    const checkInChanged =
      stay === null || request.checkInDate !== stay.checkInDate;
    if (checkInChanged && request.checkInDate < today) {
      setPastDateRequest(request);
      return;
    }

    saveStay(request);
  };

  const onInvalid = () => {
    if (selectedGuest === null) {
      setGuestError("Wybierz gościa.");
    }
  };

  const confirmPastDate = () => {
    if (!pastDateRequest) return;
    const request = pastDateRequest;
    setPastDateRequest(null);
    saveStay(request);
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={closeGuard.handleDialogClose}
        fullWidth
        maxWidth="sm"
      >
        <form onSubmit={handleSubmit(onSubmit, onInvalid)} noValidate>
          <DialogTitle>
            {isEdit ? "Edycja rezerwacji" : "Nowa rezerwacja"}
          </DialogTitle>

          <DialogContent>
            <Stack spacing={2} sx={{ mt: 1 }}>
              {activeMutation.error && (
                <Alert severity="error">{activeMutation.error.message}</Alert>
              )}

              {onlyNotesEditable && (
                <Alert severity="info">
                  W tym statusie pobytu można zmienić tylko uwagi.
                </Alert>
              )}

              <GuestPicker
                hotelId={hotelId}
                value={selectedGuest}
                onChange={changeGuest}
                error={guestError}
                onAddNew={() => setIsGuestFormOpen(true)}
                disabled={!editable.guest}
              />

              <FormTextField
                control={control}
                name="roomId"
                label="Pokój"
                select
                required
                disabled={!editable.room}
              >
                {roomOptions.map((room) => (
                  <MenuItem key={room.id} value={String(room.id)}>
                    {room.number} - {room.roomTypeName}
                  </MenuItem>
                ))}
              </FormTextField>

              <Stack direction="row" spacing={2}>
                <FormTextField
                  control={control}
                  name="checkInDate"
                  label="Przyjazd"
                  type="date"
                  required
                  fullWidth
                  disabled={!editable.checkIn}
                  slotProps={{ inputLabel: { shrink: true } }}
                />
                <FormTextField
                  control={control}
                  name="checkOutDate"
                  label="Wyjazd"
                  type="date"
                  required
                  fullWidth
                  disabled={!editable.checkOut}
                  slotProps={{ inputLabel: { shrink: true } }}
                />
              </Stack>

              {pricePreview && <Alert severity="info">{pricePreview}</Alert>}

              <FormTextField
                control={control}
                name="notes"
                label="Uwagi"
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

      <GuestFormDialog
        open={isGuestFormOpen}
        hotelId={hotelId}
        guest={null}
        onClose={() => setIsGuestFormOpen(false)}
        onCreated={changeGuest}
      />

      <ConfirmDialog
        open={pastDateRequest !== null}
        title="Przyjazd w przeszłości"
        message={`Data przyjazdu (${pastDateRequest ? formatDate(pastDateRequest.checkInDate) : ""}) jest w przeszłości. Czy na pewno zapisać pobyt, który już się rozpoczął?`}
        confirmLabel="Tak, zapisz"
        onConfirm={confirmPastDate}
        onClose={() => setPastDateRequest(null)}
        isPending={false}
        error={null}
      />
      <DiscardChangesDialog
        open={closeGuard.isConfirmOpen}
        onDiscard={closeGuard.confirmDiscard}
        onCancel={closeGuard.cancelDiscard}
      />
    </>
  );
}
