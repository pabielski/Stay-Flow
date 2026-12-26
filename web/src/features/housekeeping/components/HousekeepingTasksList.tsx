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
  Stack,
  Typography,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import FactCheckIcon from "@mui/icons-material/FactCheck";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import { RowActionButton } from "../../../components/RowActionButton";
import { formatDate } from "../../../lib/dates";
import { housekeepingTaskStatuses } from "../housekeepingStatuses";
import type { HousekeepingTask } from "../types/housekeeping";
import { ChecklistProgress } from "./ChecklistProgress";
import { useTableSort } from "../../../hooks/useTableSort";

type HousekeepingTasksListProps = {
  tasks: HousekeepingTask[];
  isLoading: boolean;
  error: string | null;
  onAssign: (task: HousekeepingTask) => void;
  onInspect: (task: HousekeepingTask) => void;
};

export function HousekeepingTasksList({
  tasks,
  isLoading,
  error,
  onAssign,
  onInspect,
}: HousekeepingTasksListProps) {
  const { sortedRows, orderBy, order, requestSort } = useTableSort(tasks);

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
            <TableCell>
              <TableSortLabel
                active={orderBy === "scheduledDate"}
                direction={order}
                onClick={() => requestSort("scheduledDate")}
              >
                Data
              </TableSortLabel>
            </TableCell>
            <TableCell>Status</TableCell>
            <TableCell>
              <TableSortLabel
                active={orderBy === "assignedToName"}
                direction={order}
                onClick={() => requestSort("assignedToName")}
              >
                Pokojowa
              </TableSortLabel>
            </TableCell>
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

          {sortedRows.map((task) => {
            const status = housekeepingTaskStatuses[task.status];

            return (
              <TableRow key={task.id}>
                <TableCell>{task.roomNumber}</TableCell>
                <TableCell>{formatDate(task.scheduledDate)}</TableCell>
                <TableCell>
                  <Stack spacing={0.5} sx={{ alignItems: "flex-start" }}>
                    <Chip
                      label={status.label}
                      color={status.color}
                      size="small"
                    />
                    {task.inspectionNotes && (
                      <Typography variant="caption" color="text.secondary">
                        Uwagi: {task.inspectionNotes}
                      </Typography>
                    )}
                  </Stack>
                </TableCell>
                <TableCell>{task.assignedToName ?? "-"}</TableCell>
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
                  {task.status === "completed" && (
                    <RowActionButton
                      color="success"
                      startIcon={<FactCheckIcon />}
                      aria-label={`Sprawdź pokój ${task.roomNumber}`}
                      onClick={() => onInspect(task)}
                    >
                      Sprawdź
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
