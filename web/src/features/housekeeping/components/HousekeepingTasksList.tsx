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
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import { RowActionButton } from "../../../components/RowActionButton";
import { formatDate } from "../../../lib/dates";
import { housekeepingTaskStatuses } from "../housekeepingStatuses";
import type { HousekeepingTask } from "../types/housekeeping";
import { ChecklistProgress } from "./ChecklistProgress";

type HousekeepingTasksListProps = {
  tasks: HousekeepingTask[];
  isLoading: boolean;
  error: string | null;
  onAssign: (task: HousekeepingTask) => void;
};

export function HousekeepingTasksList({
  tasks,
  isLoading,
  error,
  onAssign,
}: HousekeepingTasksListProps) {
  if (isLoading) return <CircularProgress />;
  if (error) return <Alert severity="error">{error}</Alert>;

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Pokój</TableCell>
            <TableCell>Data</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Pokojowa</TableCell>
            <TableCell>Checklista</TableCell>
            <TableCell align="right">Akcje</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {tasks.length === 0 && (
            <TableRow>
              <TableCell colSpan={6} align="center">
                Brak zadań spełniających kryteria.
              </TableCell>
            </TableRow>
          )}

          {tasks.map((task) => {
            const status = housekeepingTaskStatuses[task.status];

            return (
              <TableRow key={task.id}>
                <TableCell>{task.roomNumber}</TableCell>
                <TableCell>{formatDate(task.scheduledDate)}</TableCell>
                <TableCell>
                  <Chip
                    label={status.label}
                    color={status.color}
                    size="small"
                  />
                </TableCell>
                <TableCell>{task.assignedToName ?? "—"}</TableCell>
                <TableCell>
                  <ChecklistProgress
                    done={task.checklistDone}
                    total={task.checklistTotal}
                  />
                </TableCell>
                <TableCell align="right">
                  {task.status === "pending" && (
                    <RowActionButton
                      startIcon={<PersonAddIcon />}
                      aria-label={`Przydziel pokojową: pokój ${task.roomNumber}`}
                      onClick={() => onAssign(task)}
                    >
                      Przydziel
                    </RowActionButton>
                  )}
                  {task.status === "assigned" && (
                    <RowActionButton
                      startIcon={<EditIcon />}
                      aria-label={`Zmień pokojową: pokój ${task.roomNumber}`}
                      onClick={() => onAssign(task)}
                    >
                      Zmień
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
