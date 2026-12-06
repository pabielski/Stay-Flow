import {
  Alert,
  Chip,
  CircularProgress,
  FormControlLabel,
  IconButton,
  Paper,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import BlockIcon from "@mui/icons-material/Block";
import { useState } from "react";
import { useRoomTypes } from "../hooks/useRoomTypes";
import type { RoomType } from "../types/roomTypes";
import { useAuth } from "../../auth/hooks/useAuth";
import { Permissions } from "../../users/permissions";

type RoomTypesTableProps = {
  hotelId: number;
  onEdit: (roomType: RoomType) => void;
  onDeactivate: (roomType: RoomType) => void;
};

function formatPrice(price: number) {
  return price.toLocaleString("pl-PL", { style: "currency", currency: "PLN" });
}

export function RoomTypesTable({
  hotelId,
  onEdit,
  onDeactivate,
}: RoomTypesTableProps) {
  const [showInactiveRoomTypes, setShowInactiveRoomTypes] = useState(false);
  const { roomTypes, isLoading, error } = useRoomTypes(hotelId, {
    includeInactive: showInactiveRoomTypes,
  });
  const { hasPermission } = useAuth();
  const canManage = hasPermission(Permissions.RoomTypesManage);

  if (isLoading) return <CircularProgress />;
  if (error) return <Alert severity="error">{error}</Alert>;

  return (
    <>
      <FormControlLabel
        control={
          <Switch
            checked={showInactiveRoomTypes}
            onChange={(event) => setShowInactiveRoomTypes(event.target.checked)}
          />
        }
        label="Pokaż nieaktywne"
        sx={{ mb: 1 }}
      />
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Nazwa</TableCell>
              <TableCell>Opis</TableCell>
              <TableCell>Liczba osób</TableCell>
              <TableCell>Metraż (m²)</TableCell>
              <TableCell>Cena za noc</TableCell>
              <TableCell>Status</TableCell>
              {canManage && <TableCell align="right">Akcje</TableCell>}
            </TableRow>
          </TableHead>
          <TableBody>
            {roomTypes.map((roomType) => (
              <TableRow key={roomType.id}>
                <TableCell>{roomType.name}</TableCell>
                <TableCell>{roomType.description}</TableCell>
                <TableCell>{roomType.maxOccupancy}</TableCell>
                <TableCell>{roomType.sizeM2}</TableCell>
                <TableCell>{formatPrice(roomType.pricePerNight)}</TableCell>
                <TableCell>
                  {roomType.isActive ? (
                    <Chip label="Aktywny" color="success" size="small" />
                  ) : (
                    <Chip label="Nieaktywny" size="small" />
                  )}
                </TableCell>
                {canManage && (
                  <TableCell align="right">
                    <Tooltip title="Edytuj">
                      <IconButton
                        aria-label={`Edytuj typ pokoju ${roomType.name}`}
                        onClick={() => onEdit(roomType)}
                      >
                        <EditIcon />
                      </IconButton>
                    </Tooltip>
                    {roomType.isActive && (
                      <Tooltip title="Dezaktywuj">
                        <IconButton
                          aria-label={`Dezaktywuj typ pokoju ${roomType.name}`}
                          color="error"
                          onClick={() => onDeactivate(roomType)}
                        >
                          <BlockIcon />
                        </IconButton>
                      </Tooltip>
                    )}
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
}
