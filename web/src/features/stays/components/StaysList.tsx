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
import LoginIcon from "@mui/icons-material/Login";
import LogoutIcon from "@mui/icons-material/Logout";
import EventBusyIcon from "@mui/icons-material/EventBusy";
import { formatDate } from "../../../lib/dates";
import { paymentStatuses, stayStatuses } from "../stayStatuses";
import type { Stay } from "../types/stay";
import EditIcon from "@mui/icons-material/Edit";
import { useTableSort } from "../../../hooks/useTableSort";

type StaysListProps = {
  stays: Stay[];
  isLoading: boolean;
  error: string | null;
  onCheckIn: (stay: Stay) => void;
  onCheckOut: (stay: Stay) => void;
  onCancel: (stay: Stay) => void;
  onEdit: (stay: Stay) => void;
};

export function StaysList({
  stays,
  isLoading,
  error,
  onCheckIn,
  onCheckOut,
  onCancel,
  onEdit,
}: StaysListProps) {
  const { sortedRows, orderBy, order, requestSort } = useTableSort(stays);

  if (isLoading) return <CircularProgress />;
  if (error) return <Alert severity="error">{error}</Alert>;

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>
              <TableSortLabel
                active={orderBy === "roomNumber"}
                direction={order}
                onClick={() => requestSort("roomNumber")}
              >
                Pokój
              </TableSortLabel>
            </TableCell>
            <TableCell>Gość</TableCell>
            <TableCell>
              <TableSortLabel
                active={orderBy === "checkInDate"}
                direction={order}
                onClick={() => requestSort("checkInDate")}
              >
                Przyjazd
              </TableSortLabel>
            </TableCell>
            <TableCell>
              <TableSortLabel
                active={orderBy === "checkOutDate"}
                direction={order}
                onClick={() => requestSort("checkOutDate")}
              >
                Wyjazd
              </TableSortLabel>
            </TableCell>
            <TableCell align="right">
              <TableSortLabel
                active={orderBy === "totalPrice"}
                direction={order}
                onClick={() => requestSort("totalPrice")}
              >
                Cena
              </TableSortLabel>
            </TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Płatność</TableCell>
            <TableCell align="right">Akcje</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {stays.length === 0 && (
            <TableRow>
              <TableCell colSpan={8} align="center">
                Brak pobytów spełniających kryteria.
              </TableCell>
            </TableRow>
          )}

          {sortedRows.map((stay) => {
            const status = stayStatuses[stay.status];
            const payment = paymentStatuses[stay.paymentStatus];

            return (
              <TableRow key={stay.id}>
                <TableCell>{stay.roomNumber}</TableCell>
                <TableCell>
                  {stay.primaryGuest.firstName} {stay.primaryGuest.lastName}
                </TableCell>
                <TableCell>{formatDate(stay.checkInDate)}</TableCell>
                <TableCell>{formatDate(stay.checkOutDate)}</TableCell>
                <TableCell align="right">
                  {stay.totalPrice.toLocaleString("pl-PL", {
                    style: "currency",
                    currency: "PLN",
                  })}
                </TableCell>
                <TableCell>
                  <Chip
                    label={status.label}
                    color={status.color}
                    size="small"
                  />
                </TableCell>
                <TableCell>
                  <Chip
                    label={payment.label}
                    color={payment.color}
                    size="small"
                    variant="outlined"
                  />
                </TableCell>

                <TableCell align="right">
                  <Tooltip title="Edytuj">
                    <IconButton
                      aria-label={`Edytuj rezerwację pokoju ${stay.roomNumber}`}
                      onClick={() => onEdit(stay)}
                    >
                      <EditIcon />
                    </IconButton>
                  </Tooltip>
                  {stay.status === "expected" && (
                    <>
                      <Tooltip title="Zamelduj">
                        <IconButton
                          aria-label={`Zamelduj gościa w pokoju ${stay.roomNumber}`}
                          color="success"
                          onClick={() => onCheckIn(stay)}
                        >
                          <LoginIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Anuluj rezerwację">
                        <IconButton
                          aria-label={`Anuluj rezerwację pokoju ${stay.roomNumber}`}
                          color="error"
                          onClick={() => onCancel(stay)}
                        >
                          <EventBusyIcon />
                        </IconButton>
                      </Tooltip>
                    </>
                  )}
                  {stay.status === "checked_in" && (
                    <Tooltip title="Wymelduj">
                      <IconButton
                        aria-label={`Wymelduj gościa z pokoju ${stay.roomNumber}`}
                        onClick={() => onCheckOut(stay)}
                      >
                        <LogoutIcon />
                      </IconButton>
                    </Tooltip>
                  )}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
