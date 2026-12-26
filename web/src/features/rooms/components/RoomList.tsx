import {
  Alert,
  Chip,
  CircularProgress,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  Tooltip,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import BlockIcon from "@mui/icons-material/Block";
import type { Room } from "../types/room";
import { cleaningStatuses, technicalStatuses } from "../roomStatuses";
import { useTableSort } from "../../../hooks/useTableSort";

type RoomsListProps = {
  rooms: Room[];
  isLoading: boolean;
  error: string | null;
  canManage: boolean;
  onEdit: (room: Room) => void;
  onDeactivate: (room: Room) => void;
};

export function RoomsList({
  rooms,
  isLoading,
  error,
  canManage,
  onEdit,
  onDeactivate,
}: RoomsListProps) {
  const { sortedRows, orderBy, order, requestSort } = useTableSort(rooms);

  if (isLoading) return <CircularProgress />;
  if (error) return <Alert severity="error">{error}</Alert>;

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>
              <TableSortLabel
                active={orderBy === "number"}
                direction={order}
                onClick={() => requestSort("number")}
              >
                Numer
              </TableSortLabel>
            </TableCell>
            <TableCell>
              <TableSortLabel
                active={orderBy === "floor"}
                direction={order}
                onClick={() => requestSort("floor")}
              >
                Piętro
              </TableSortLabel>
            </TableCell>
            <TableCell>
              <TableSortLabel
                active={orderBy === "roomTypeName"}
                direction={order}
                onClick={() => requestSort("roomTypeName")}
              >
                Typ
              </TableSortLabel>
            </TableCell>
            <TableCell>Czystość</TableCell>
            <TableCell>Stan techniczny</TableCell>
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
          {sortedRows.map((room) => {
            const cleaning = cleaningStatuses[room.cleaningStatus];
            const technical = technicalStatuses[room.technicalStatus];

            return (
              <TableRow key={room.id}>
                <TableCell>{room.number}</TableCell>
                <TableCell>{room.floor}</TableCell>
                <TableCell>{room.roomTypeName}</TableCell>
                <TableCell>
                  <Chip
                    label={cleaning.label}
                    color={cleaning.color}
                    size="small"
                  />
                </TableCell>
                <TableCell>
                  <Chip
                    label={technical.label}
                    color={technical.color}
                    size="small"
                  />
                </TableCell>
                <TableCell>
                  {room.isActive ? (
                    <Chip
                      label="Aktywny"
                      color="success"
                      size="small"
                      variant="outlined"
                    />
                  ) : (
                    <Chip label="Nieaktywny" size="small" variant="outlined" />
                  )}
                </TableCell>
                {canManage && (
                  <TableCell align="right">
                    <Tooltip title="Edytuj">
                      <IconButton
                        aria-label={`Edytuj pokój ${room.number}`}
                        onClick={() => onEdit(room)}
                      >
                        <EditIcon />
                      </IconButton>
                    </Tooltip>
                    {room.isActive && (
                      <Tooltip title="Dezaktywuj">
                        <IconButton
                          aria-label={`Dezaktywuj pokój ${room.number}`}
                          color="error"
                          onClick={() => onDeactivate(room)}
                        >
                          <BlockIcon />
                        </IconButton>
                      </Tooltip>
                    )}
                  </TableCell>
                )}
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
