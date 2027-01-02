import { useNavigate } from "react-router";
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
  TableSortLabel,
} from "@mui/material";
import { RowActionButton } from "../../../components/RowActionButton";
import { useTableSort } from "../../../hooks/useTableSort";
import { formatDate } from "../../../lib/dates";
import { paymentStatuses, stayStatuses } from "../stayStatuses";
import type { Stay } from "../types/stay";
import { formatPrice } from "../../../lib/money";

type StaysListProps = {
  stays: Stay[];
  isLoading: boolean;
  error: string | null;
  onCheckIn: (stay: Stay) => void;
  onCheckOut: (stay: Stay) => void;
};

export function StaysList({
  stays,
  isLoading,
  error,
  onCheckIn,
  onCheckOut,
}: StaysListProps) {
  const navigate = useNavigate();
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
              <TableRow
                key={stay.id}
                hover
                onClick={() => navigate(`/stays/${stay.id}`)}
                sx={{ cursor: "pointer" }}
              >
                <TableCell>{stay.roomNumber}</TableCell>
                <TableCell>
                  {stay.primaryGuest.firstName} {stay.primaryGuest.lastName}
                </TableCell>
                <TableCell>{formatDate(stay.checkInDate)}</TableCell>
                <TableCell>{formatDate(stay.checkOutDate)}</TableCell>
                <TableCell align="right">
                  {formatPrice(stay.totalPrice)}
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
                    <RowActionButton
                      color="success"
                      onClick={(event) => {
                        event.stopPropagation();
                        onCheckIn(stay);
                      }}
                    >
                      Zamelduj
                    </RowActionButton>
                  )}
                  {stay.status === "checked_in" && (
                    <RowActionButton
                      onClick={(event) => {
                        event.stopPropagation();
                        onCheckOut(stay);
                      }}
                    >
                      Wymelduj
                    </RowActionButton>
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
