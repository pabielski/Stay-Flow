import {
  Alert,
  Chip,
  CircularProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Tooltip,
  Switch,
  FormControlLabel,
  TableSortLabel,
} from "@mui/material";
import { useHotels } from "../hooks/useHotels";
import EditIcon from "@mui/icons-material/Edit";
import type { Hotel } from "../types/hotel";
import BlockIcon from "@mui/icons-material/Block";
import { useState } from "react";
import { RoomTypesList } from "../../roomtypes/components/RoomTypesList";
import { useTableSort } from "../../../hooks/useTableSort";
type HotelsListProps = {
  onEdit: (hotel: Hotel) => void;
  onDeactivate: (hotel: Hotel) => void;
  canManage: boolean;
};

export function HotelsList({
  onEdit,
  onDeactivate,
  canManage,
}: HotelsListProps) {
  const [showInactiveHotels, setShowInactiveHotels] = useState(false);
  const { hotels, isLoading, error } = useHotels({
    includeInactive: showInactiveHotels,
  });
  const { sortedRows, orderBy, order, requestSort } = useTableSort(hotels);
  if (isLoading) return <CircularProgress />;
  if (error) return <Alert severity="error">{error}</Alert>;
  return (
    <>
      <FormControlLabel
        control={
          <Switch
            checked={showInactiveHotels}
            onChange={(event) => setShowInactiveHotels(event.target.checked)}
          />
        }
        label="Pokaż nieaktywne"
        sx={{ mb: 1 }}
      />
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>
                <TableSortLabel
                  active={orderBy === "name"}
                  direction={order}
                  onClick={() => requestSort("name")}
                >
                  Nazwa
                </TableSortLabel>
              </TableCell>
              <TableCell>
                <TableSortLabel
                  active={orderBy === "city"}
                  direction={order}
                  onClick={() => requestSort("city")}
                >
                  Miasto
                </TableSortLabel>
              </TableCell>
              <TableCell>Pokoje</TableCell>
              <TableCell>
                <TableSortLabel
                  active={orderBy === "address"}
                  direction={order}
                  onClick={() => requestSort("address")}
                >
                  Adres
                </TableSortLabel>
              </TableCell>
              <TableCell>
                <TableSortLabel
                  active={orderBy === "isActive"}
                  direction={order}
                  onClick={() => requestSort("isActive")}
                >
                  Status
                </TableSortLabel>
              </TableCell>
              {canManage && <TableCell align="right">Akcje</TableCell>}
            </TableRow>
          </TableHead>
          <TableBody>
            {sortedRows.map((hotel) => (
              <TableRow key={hotel.id}>
                <TableCell>{hotel.name}</TableCell>
                <TableCell>{hotel.city}</TableCell>
                <TableCell>
                  <RoomTypesList hotelId={hotel.id} />
                </TableCell>
                <TableCell>{hotel.address}</TableCell>
                <TableCell>
                  {hotel.isActive ? (
                    <Chip label="Aktywny" color="success" size="small" />
                  ) : (
                    <Chip label="Nieaktywny" size="small" />
                  )}
                </TableCell>
                {canManage && (
                  <TableCell align="right">
                    <Tooltip title="Edytuj">
                      <IconButton
                        aria-label={`Edytuj hotel ${hotel.name}`}
                        onClick={() => onEdit(hotel)}
                      >
                        <EditIcon />
                      </IconButton>
                    </Tooltip>
                    {hotel.isActive && (
                      <Tooltip title="Dezaktywuj">
                        <IconButton
                          aria-label={`Dezaktywuj hotel ${hotel.name}`}
                          color="error"
                          onClick={() => onDeactivate(hotel)}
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
