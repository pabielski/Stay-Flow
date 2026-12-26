import EditIcon from "@mui/icons-material/Edit";
import {
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
  TableSortLabel,
} from "@mui/material";
import type { Guest } from "../types/guest";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import { useTableSort } from "../../../hooks/useTableSort";
type GuestsTableProps = {
  guests: Guest[];
  onEdit: (guest: Guest) => void;
  onDelete: (guest: Guest) => void;
};

export function GuestsTable({ guests, onEdit, onDelete }: GuestsTableProps) {
  const { sortedRows, orderBy, order, requestSort } = useTableSort(
    guests,
    "lastName",
  );
  if (guests.length === 0) {
    return (
      <Typography color="text.secondary">
        Brak gości do wyświetlenia.
      </Typography>
    );
  }

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>
              <TableSortLabel
                active={orderBy === "lastName"}
                direction={order}
                onClick={() => requestSort("lastName")}
              >
                Nazwisko i imię
              </TableSortLabel>
            </TableCell>
            <TableCell>
              <TableSortLabel
                active={orderBy === "email"}
                direction={order}
                onClick={() => requestSort("email")}
              >
                E-mail
              </TableSortLabel>
            </TableCell>
            <TableCell>
              <TableSortLabel
                active={orderBy === "phone"}
                direction={order}
                onClick={() => requestSort("phone")}
              >
                Telefon
              </TableSortLabel>
            </TableCell>
            <TableCell align="right">Akcje</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {sortedRows.map((guest) => (
            <TableRow key={guest.id}>
              <TableCell>
                {guest.lastName} {guest.firstName}
              </TableCell>
              <TableCell>{guest.email ?? "-"}</TableCell>
              <TableCell>{guest.phone ?? "-"}</TableCell>
              <TableCell align="right">
                <Tooltip title="Edytuj">
                  <IconButton
                    aria-label={`Edytuj gościa ${guest.firstName} ${guest.lastName}`}
                    onClick={() => onEdit(guest)}
                  >
                    <EditIcon />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Usuń">
                  <IconButton
                    aria-label={`Usuń gościa ${guest.firstName} ${guest.lastName}`}
                    color="error"
                    onClick={() => onDelete(guest)}
                  >
                    <DeleteOutlinedIcon />
                  </IconButton>
                </Tooltip>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
