import {
  Alert,
  Chip,
  CircularProgress,
  IconButton,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
} from "@mui/material";
import BlockIcon from "@mui/icons-material/Block";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import EditIcon from "@mui/icons-material/Edit";
import { useAuth } from "../../auth/hooks/useAuth";
import { useUsers } from "../hooks/useUsers";
import type { User } from "../types/user";

type UsersListProps = {
  onEdit: (user: User) => void;
  onDeactivate: (user: User) => void;
  onActivate: (user: User) => void;
};

function formatDateTime(value: string | null) {
  return value ? new Date(value).toLocaleString("pl-PL") : "-";
}

export function UsersList({
  onEdit,
  onDeactivate,
  onActivate,
}: UsersListProps) {
  const { users, isLoading, error } = useUsers();
  const { user: currentUser } = useAuth();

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
            <TableCell align="right">Akcje</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {users.map((user) => {
            const fullName = `${user.firstName} ${user.lastName}`;
            const isOwnAccount = currentUser?.userId === user.id;

            return (
              <TableRow key={user.id}>
                <TableCell>{fullName}</TableCell>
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
                <TableCell align="right">
                  <Tooltip title="Edytuj">
                    <IconButton
                      aria-label={`Edytuj użytkownika ${fullName}`}
                      onClick={() => onEdit(user)}
                    >
                      <EditIcon />
                    </IconButton>
                  </Tooltip>
                  {user.isActive && !isOwnAccount && (
                    <Tooltip title="Dezaktywuj">
                      <IconButton
                        aria-label={`Dezaktywuj użytkownika ${fullName}`}
                        color="error"
                        onClick={() => onDeactivate(user)}
                      >
                        <BlockIcon />
                      </IconButton>
                    </Tooltip>
                  )}
                  {!user.isActive && (
                    <Tooltip title="Aktywuj">
                      <IconButton
                        aria-label={`Aktywuj użytkownika ${fullName}`}
                        color="success"
                        onClick={() => onActivate(user)}
                      >
                        <CheckCircleOutlinedIcon />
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
