import {
  Alert,
  Chip,
  CircularProgress,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { useUsers } from "../hooks/useUsers";

function formatDateTime(value: string | null) {
  return value ? new Date(value).toLocaleString("pl-PL") : "—";
}

export function UsersList() {
  const { users, isLoading, error } = useUsers();

  if (isLoading) return <CircularProgress />;
  if (error) return <Alert severity="error">{error}</Alert>;

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Imię i nazwisko</TableCell>
            <TableCell>E-mail</TableCell>
            <TableCell>Hotel</TableCell>
            <TableCell>Role</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Ostatnie logowanie</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {users.map((user) => (
            <TableRow key={user.id}>
              <TableCell>
                {user.firstName} {user.lastName}
              </TableCell>
              <TableCell>{user.email}</TableCell>
              <TableCell>{user.hotelName ?? "—"}</TableCell>
              <TableCell>
                <Stack
                  direction="row"
                  spacing={0.5}
                  useFlexGap
                  sx={{ flexWrap: "wrap" }}
                >
                  {user.roles.map((role) => (
                    <Chip
                      key={role}
                      label={role}
                      size="small"
                      variant="outlined"
                    />
                  ))}
                </Stack>
              </TableCell>
              <TableCell>
                {user.isActive ? (
                  <Chip label="Aktywny" color="success" size="small" />
                ) : (
                  <Chip label="Nieaktywny" size="small" />
                )}
              </TableCell>
              <TableCell>{formatDateTime(user.lastLoginAt)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
