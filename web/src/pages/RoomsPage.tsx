import { useState } from "react";
import {
  Box,
  Button,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { ConfirmDialog } from "../components/ConfirmDialog";
import { useAuth } from "../features/auth/hooks/useAuth";
import { Permissions } from "../features/users/permissions";
import { useHotels } from "../features/hotels/hooks/useHotels";
import { useRoomTypes } from "../features/roomtypes/hooks/useRoomTypes";
import { RoomsList } from "../features/rooms/components/RoomList";
import { RoomFormDialog } from "../features/rooms/components/RoomFormDialog";
import { useRooms } from "../features/rooms/hooks/useRooms";
import { useDeactivateRoom } from "../features/rooms/hooks/useDeactivateRoom";
import type { Room } from "../features/rooms/types/room";

export function RoomsPage() {
  const { user, hasPermission } = useAuth();
  const canManage = hasPermission(Permissions.RoomsManage);

  // Wybór hotelu
  const { hotels } = useHotels({ includeInactive: false });
  const [selectedHotelId, setSelectedHotelId] = useState<number | null>(
    user?.hotelId ?? null,
  );
  const hotelId = selectedHotelId ?? hotels[0]?.id ?? null;

  //Filtr typu pokoju
  const { roomTypes } = useRoomTypes(hotelId ?? 0, { includeInactive: true });
  const [roomTypeId, setRoomTypeId] = useState<number | null>(null);

  // Lista pokoi
  const { rooms, isLoading, error } = useRooms(hotelId, roomTypeId);

  // formularz i potwierdzenie dezaktywacji
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [roomToDeactivate, setRoomToDeactivate] = useState<Room | null>(null);
  const deactivateRoom = useDeactivateRoom();

  const changeHotel = (newHotelId: number) => {
    setSelectedHotelId(newHotelId);
    setRoomTypeId(null);
  };

  const openCreate = () => {
    setSelectedRoom(null);
    setIsFormOpen(true);
  };

  const openEdit = (room: Room) => {
    setSelectedRoom(room);
    setIsFormOpen(true);
  };

  const closeDeactivate = () => {
    setRoomToDeactivate(null);
    deactivateRoom.reset();
  };

  const confirmDeactivate = () => {
    if (!roomToDeactivate) return;
    deactivateRoom.mutate(roomToDeactivate.id, { onSuccess: closeDeactivate });
  };

  return (
    <Box>
      <Stack
        direction="row"
        sx={{ justifyContent: "space-between", alignItems: "center", mb: 2 }}
      >
        <Typography variant="h4" component="h1">
          Pokoje
        </Typography>
        {canManage && hotelId !== null && (
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={openCreate}
          >
            Dodaj pokój
          </Button>
        )}
      </Stack>

      <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
        {hotels.length > 1 && (
          <TextField
            select
            label="Hotel"
            value={hotelId ?? ""}
            onChange={(e) => changeHotel(Number(e.target.value))}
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
          label="Typ pokoju"
          value={roomTypeId ?? ""}
          onChange={(e) =>
            setRoomTypeId(e.target.value === "" ? null : Number(e.target.value))
          }
          sx={{ minWidth: 200 }}
        >
          <MenuItem value="">Wszystkie</MenuItem>
          {roomTypes.map((roomType) => (
            <MenuItem key={roomType.id} value={roomType.id}>
              {roomType.name}
            </MenuItem>
          ))}
        </TextField>
      </Stack>

      <RoomsList
        rooms={rooms}
        isLoading={isLoading}
        error={error}
        canManage={canManage}
        onEdit={openEdit}
        onDeactivate={setRoomToDeactivate}
      />

      {hotelId !== null && (
        <RoomFormDialog
          open={isFormOpen}
          hotelId={hotelId}
          room={selectedRoom}
          onClose={() => setIsFormOpen(false)}
        />
      )}

      <ConfirmDialog
        open={roomToDeactivate !== null}
        title="Dezaktywacja pokoju"
        message={`Czy na pewno chcesz dezaktywować pokój ${roomToDeactivate?.number}? Jego dane i historia zostaną zachowane.`}
        confirmLabel="Dezaktywuj"
        onConfirm={confirmDeactivate}
        onClose={closeDeactivate}
        isPending={deactivateRoom.isPending}
        error={deactivateRoom.error?.message ?? null}
      />
    </Box>
  );
}
