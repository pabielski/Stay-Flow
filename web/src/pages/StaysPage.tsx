import { useState } from "react";
import {
  Box,
  MenuItem,
  Stack,
  TextField,
  Typography,
  Button,
} from "@mui/material";
import { ConfirmDialog } from "../components/ConfirmDialog";
import { useAuth } from "../features/auth/hooks/useAuth";
import { useHotels } from "../features/hotels/hooks/useHotels";
import { StaysList } from "../features/stays/components/StaysList";
import { useCancelStay } from "../features/stays/hooks/useCancelStay";
import { useCheckInStay } from "../features/stays/hooks/useCheckInStay";
import { useCheckOutStay } from "../features/stays/hooks/useCheckOutStay";
import { useStays } from "../features/stays/hooks/useStays";
import { stayStatuses } from "../features/stays/stayStatuses";
import AddIcon from "@mui/icons-material/Add";
import { StayFormDialog } from "../features/stays/components/StayFormDialog";
import { getTodayIsoDate } from "../lib/dates";
import type {
  Stay,
  StayAction,
  StayStatus,
} from "../features/stays/types/stay";
import { formatDate } from "../lib/dates";

type PendingAction = {
  stay: Stay;
  action: StayAction;
};

export function StaysPage() {
  const { user } = useAuth();
  const [isFormOpen, setIsFormOpen] = useState(false);

  const { hotels } = useHotels({ includeInactive: false });
  const [selectedHotelId, setSelectedHotelId] = useState<number | null>(
    user?.hotelId ?? null,
  );
  const hotelId = selectedHotelId ?? hotels[0]?.id ?? null;

  const [status, setStatus] = useState<StayStatus | null>(null);
  const [from, setFrom] = useState<string | null>(null);
  const [to, setTo] = useState<string | null>(null);

  const { stays, isLoading, error } = useStays(hotelId, { status, from, to });

  const [editedStay, setEditedStay] = useState<Stay | null>(null);

  const [pendingAction, setPendingAction] = useState<PendingAction | null>(
    null,
  );
  const checkInStay = useCheckInStay();
  const checkOutStay = useCheckOutStay();
  const cancelStay = useCancelStay();

  const activeMutation =
    pendingAction?.action === "check-out"
      ? checkOutStay
      : pendingAction?.action === "cancel"
        ? cancelStay
        : checkInStay;

  const closeConfirm = () => {
    setPendingAction(null);
    checkInStay.reset();
    checkOutStay.reset();
    cancelStay.reset();
  };
  const openCreate = () => {
    setEditedStay(null);
    setIsFormOpen(true);
  };
  const openEdit = (stay: Stay) => {
    setEditedStay(stay);
    setIsFormOpen(true);
  };
  const confirmAction = () => {
    if (!pendingAction) return;
    activeMutation.mutate(pendingAction.stay.id, { onSuccess: closeConfirm });
  };

  const getConfirmTexts = (pending: PendingAction) => {
    const { stay } = pending;
    const guestName = `${stay.primaryGuest.firstName} ${stay.primaryGuest.lastName}`;

    if (pending.action === "check-in") {
      return {
        title: "Zameldowanie",
        message: `Zameldować gościa ${guestName} w pokoju ${stay.roomNumber}?`,
        confirmLabel: "Zamelduj",
      };
    }
    if (pending.action === "check-out") {
      const isEarlyDeparture = stay.checkOutDate > getTodayIsoDate();
      return {
        title: "Wymeldowanie",
        message: isEarlyDeparture
          ? `Gość ${guestName} wyjeżdża przed terminem (${formatDate(stay.checkOutDate)}). Pobyt zostanie skrócony do dzisiaj, a cena przeliczona za faktyczne noce. Pokój zostanie oznaczony jako do sprzątania.`
          : `Wymeldować gościa ${guestName} z pokoju ${stay.roomNumber}? Pokój zostanie oznaczony jako do sprzątania.`,
        confirmLabel: "Wymelduj",
      };
    }
    return {
      title: "Anulowanie rezerwacji",
      message: `Anulować rezerwację gościa ${guestName} (pokój ${stay.roomNumber}, ${formatDate(stay.checkInDate)}–${formatDate(stay.checkOutDate)})? Termin zostanie zwolniony.`,
      confirmLabel: "Anuluj rezerwację",
    };
  };

  const confirmTexts = pendingAction ? getConfirmTexts(pendingAction) : null;

  return (
    <Box>
      <Stack
        direction="row"
        sx={{ justifyContent: "space-between", alignItems: "center", mb: 2 }}
      >
        <Typography variant="h4" component="h1">
          Pobyty
        </Typography>
        {hotelId !== null && (
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={openCreate}
          >
            Nowa rezerwacja
          </Button>
        )}
      </Stack>

      <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
        {hotels.length > 1 && (
          <TextField
            select
            label="Hotel"
            value={hotelId ?? ""}
            onChange={(e) => setSelectedHotelId(Number(e.target.value))}
            sx={{ minWidth: 240 }}
          >
            {hotels.map((hotel) => (
              <MenuItem key={hotel.id} value={hotel.id}>
                {hotel.name}
              </MenuItem>
            ))}
          </TextField>
        )}

        <TextField
          select
          label="Status"
          value={status ?? ""}
          onChange={(e) =>
            setStatus(
              e.target.value === "" ? null : (e.target.value as StayStatus),
            )
          }
          sx={{ minWidth: 200 }}
        >
          <MenuItem value="">Wszystkie</MenuItem>
          {Object.entries(stayStatuses).map(([value, info]) => (
            <MenuItem key={value} value={value}>
              {info.label}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          type="date"
          label="Od"
          value={from ?? ""}
          onChange={(e) =>
            setFrom(e.target.value === "" ? null : e.target.value)
          }
          slotProps={{ inputLabel: { shrink: true } }}
        />

        <TextField
          type="date"
          label="Do"
          value={to ?? ""}
          onChange={(e) => setTo(e.target.value === "" ? null : e.target.value)}
          slotProps={{ inputLabel: { shrink: true } }}
        />
      </Stack>

      <StaysList
        stays={stays}
        isLoading={isLoading}
        error={error}
        onEdit={openEdit}
        onCheckIn={(stay) => setPendingAction({ stay, action: "check-in" })}
        onCheckOut={(stay) => setPendingAction({ stay, action: "check-out" })}
        onCancel={(stay) => setPendingAction({ stay, action: "cancel" })}
      />
      {hotelId !== null && isFormOpen && (
        <StayFormDialog
          open
          hotelId={hotelId}
          stay={editedStay}
          onClose={() => setIsFormOpen(false)}
        />
      )}
      <ConfirmDialog
        open={pendingAction !== null}
        title={confirmTexts?.title ?? ""}
        message={confirmTexts?.message ?? ""}
        confirmLabel={confirmTexts?.confirmLabel ?? ""}
        onConfirm={confirmAction}
        onClose={closeConfirm}
        isPending={activeMutation.isPending}
        error={activeMutation.error?.message ?? null}
      />
    </Box>
  );
}
