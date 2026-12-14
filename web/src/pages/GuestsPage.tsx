import {
  Alert,
  Box,
  Button,
  CircularProgress,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { useState } from "react";
import { useAuth } from "../features/auth/hooks/useAuth";
import { GuestFormDialog } from "../features/guests/components/GuestFormDialog";
import { GuestsTable } from "../features/guests/components/GuestsTable";
import { useGuests } from "../features/guests/hooks/useGuests";
import type { Guest } from "../features/guests/types/guest";
import { useHotels } from "../features/hotels/hooks/useHotels";
import { useDebouncedValue } from "../hooks/useDebouncedValue";
import { ConfirmDialog } from "../components/ConfirmDialog";
import { useDeleteGuest } from "../features/guests/hooks/useDeleteGuest";
export function GuestsPage() {
  const { user } = useAuth();
  const { hotels } = useHotels({ includeInactive: false });
  // null = the user has not picked a hotel yet, so we use the default one.
  const [selectedHotelId, setSelectedHotelId] = useState<number | null>(null);
  const hotelId = selectedHotelId ?? user?.hotelId ?? hotels[0]?.id ?? null;

  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search, 300);
  const guestsQuery = useGuests(hotelId, debouncedSearch);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editedGuest, setEditedGuest] = useState<Guest | null>(null);

  const [guestToDelete, setGuestToDelete] = useState<Guest | null>(null);
  const deleteGuest = useDeleteGuest();
  function openCreateDialog() {
    setEditedGuest(null);
    setDialogOpen(true);
  }

  function openEditDialog(guest: Guest) {
    setEditedGuest(guest);
    setDialogOpen(true);
  }
  function closeDeleteDialog() {
    setGuestToDelete(null);
    deleteGuest.reset();
  }

  function confirmDelete() {
    if (guestToDelete === null) {
      return;
    }
    deleteGuest.mutate(guestToDelete.id, { onSuccess: closeDeleteDialog });
  }
  return (
    <Box>
      <Stack
        direction="row"
        sx={{ justifyContent: "space-between", alignItems: "center", mb: 2 }}
      >
        <Typography variant="h4" component="h1">
          Goście
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={openCreateDialog}
          disabled={hotelId === null}
        >
          Dodaj gościa
        </Button>
      </Stack>

      <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
        {hotels.length > 1 && (
          <TextField
            select
            label="Hotel"
            value={hotelId ?? ""}
            onChange={(event) => setSelectedHotelId(Number(event.target.value))}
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
          label="Szukaj"
          placeholder="Imię, nazwisko lub e-mail"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          sx={{ flexGrow: 1 }}
        />
      </Stack>

      {guestsQuery.isPending && hotelId !== null && <CircularProgress />}
      {guestsQuery.isError && (
        <Alert severity="error">{guestsQuery.error.message}</Alert>
      )}
      {guestsQuery.data && (
        <GuestsTable
          guests={guestsQuery.data}
          onEdit={openEditDialog}
          onDelete={setGuestToDelete}
        />
      )}

      <GuestFormDialog
        open={dialogOpen}
        hotelId={hotelId}
        guest={editedGuest}
        onClose={() => setDialogOpen(false)}
      />
      <ConfirmDialog
        open={guestToDelete !== null}
        title="Usunięcie gościa"
        message={`Czy na pewno chcesz usunąć gościa „${guestToDelete?.firstName} ${guestToDelete?.lastName}”? Tej operacji nie można cofnąć. Gościa, który ma pobyty lub zgłoszenia, nie da się usunąć.`}
        confirmLabel="Usuń"
        onConfirm={confirmDelete}
        onClose={closeDeleteDialog}
        isPending={deleteGuest.isPending}
        error={deleteGuest.error?.message ?? null}
      />
    </Box>
  );
}
