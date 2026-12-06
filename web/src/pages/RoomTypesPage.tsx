import { useState } from "react";
import {
  Alert,
  Button,
  CircularProgress,
  Container,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { useHotels } from "../features/hotels/hooks/useHotels";
import { RoomTypesTable } from "../features/roomtypes/components/RoomTypesTable";
import { RoomTypeFormDialog } from "../features/roomtypes/components/RoomTypeFormDialog";
import type { RoomType } from "../features/roomtypes/types/roomTypes";
import { useDeactivateRoomType } from "../features/roomtypes/hooks/useDeactivateRoomType";
import { ConfirmDialog } from "../components/ConfirmDialog";
import { useAuth } from "../features/auth/hooks/useAuth";
import { Permissions } from "../features/users/permissions";

export function RoomTypesPage() {
  const { hasPermission } = useAuth();
  const canManage = hasPermission(Permissions.RoomTypesManage);

  const {
    hotels,
    isLoading: isHotelsLoading,
    error: hotelsError,
  } = useHotels({ includeInactive: false });
  const [selectedHotelId, setSelectedHotelId] = useState<number | null>(null);
  const hotelId = selectedHotelId ?? hotels[0]?.id ?? null;

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedRoomType, setSelectedRoomType] = useState<RoomType | null>(
    null,
  );

  const openCreate = () => {
    setSelectedRoomType(null);
    setIsFormOpen(true);
  };

  const openEdit = (roomType: RoomType) => {
    setSelectedRoomType(roomType);
    setIsFormOpen(true);
  };

  const [roomTypeToDeactivate, setRoomTypeToDeactivate] =
    useState<RoomType | null>(null);
  const deactivateRoomType = useDeactivateRoomType();

  const closeDeactivate = () => {
    setRoomTypeToDeactivate(null);
    deactivateRoomType.reset();
  };

  const confirmDeactivate = () => {
    if (!roomTypeToDeactivate) return;
    deactivateRoomType.mutate(roomTypeToDeactivate.id, {
      onSuccess: closeDeactivate,
    });
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Stack
        direction="row"
        sx={{ justifyContent: "space-between", alignItems: "center", mb: 2 }}
      >
        <Typography variant="h4" component="h1">
          Typy pokoi
        </Typography>
        {canManage && (
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={openCreate}
            disabled={hotelId === null}
          >
            Dodaj typ pokoju
          </Button>
        )}
      </Stack>

      {isHotelsLoading ? (
        <CircularProgress />
      ) : hotelsError ? (
        <Alert severity="error">{hotelsError}</Alert>
      ) : (
        <>
          <TextField
            select
            label="Hotel"
            value={hotelId ?? ""}
            onChange={(event) => setSelectedHotelId(Number(event.target.value))}
            sx={{ minWidth: 300, mb: 2 }}
          >
            {hotels.map((hotel) => (
              <MenuItem key={hotel.id} value={hotel.id}>
                {hotel.name}
              </MenuItem>
            ))}
          </TextField>

          {hotelId !== null && (
            <RoomTypesTable
              hotelId={hotelId}
              onEdit={openEdit}
              onDeactivate={setRoomTypeToDeactivate}
            />
          )}
        </>
      )}

      <RoomTypeFormDialog
        open={isFormOpen}
        hotelId={hotelId}
        roomType={selectedRoomType}
        onClose={() => setIsFormOpen(false)}
      />
      <ConfirmDialog
        open={roomTypeToDeactivate !== null}
        title="Dezaktywacja typu pokoju"
        message={`Czy na pewno chcesz dezaktywować typ pokoju „${roomTypeToDeactivate?.name}”? Typ zniknie z oferty, ale jego dane zostaną zachowane.`}
        confirmLabel="Dezaktywuj"
        onConfirm={confirmDeactivate}
        onClose={closeDeactivate}
        isPending={deactivateRoomType.isPending}
        error={deactivateRoomType.error?.message ?? null}
      />
    </Container>
  );
}
