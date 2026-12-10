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
  Tooltip,
} from "@mui/material";
import LoginIcon from "@mui/icons-material/Login";
import LogoutIcon from "@mui/icons-material/Logout";
import EventBusyIcon from "@mui/icons-material/EventBusy";
import { formatDate } from "../../../lib/dates";
import { paymentStatuses, stayStatuses } from "../stayStatuses";
import type { Stay } from "../types/stay";

type StaysListProps = {
  stays: Stay[];
  isLoading: boolean;
  error: string | null;
  onCheckIn: (stay: Stay) => void;
  onCheckOut: (stay: Stay) => void;
  onCancel: (stay: Stay) => void;
};

export function StaysList({
  stays,
  isLoading,
  error,
  onCheckIn,
  onCheckOut,
  onCancel,
}: StaysListProps) {
  if (isLoading) return <CircularProgress />;
  if (error) return <Alert severity="error">{error}</Alert>;

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Pokój</TableCell>
            <TableCell>Gość</TableCell>
            <TableCell>Przyjazd</TableCell>
            <TableCell>Wyjazd</TableCell>
            <TableCell align="right">Cena</TableCell>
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

          {stays.map((stay) => {
            const status = stayStatuses[stay.status];
            const payment = paymentStatuses[stay.paymentStatus];

            return (
              <TableRow key={stay.id}>
                <TableCell>{stay.roomNumber}</TableCell>
                <TableCell>{stay.primaryGuestName}</TableCell>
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
