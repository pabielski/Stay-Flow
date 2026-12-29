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
import BlockIcon from "@mui/icons-material/Block";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import EditIcon from "@mui/icons-material/Edit";
import { useTableSort } from "../../../hooks/useTableSort";
import { housekeepingTaskTypeLabels } from "../housekeepingTaskTypes";
import type { ChecklistTemplate } from "../types/checklistTemplate";

type ChecklistTemplatesTableProps = {
  templates: ChecklistTemplate[];
  isLoading: boolean;
  error: string | null;
  onEdit: (template: ChecklistTemplate) => void;
  onActivate: (template: ChecklistTemplate) => void;
  onDeactivate: (template: ChecklistTemplate) => void;
};

export function ChecklistTemplatesTable({
  templates,
  isLoading,
  error,
  onEdit,
  onActivate,
  onDeactivate,
}: ChecklistTemplatesTableProps) {
  const { sortedRows, orderBy, order, requestSort } = useTableSort(
    templates,
    "name",
  );

  if (isLoading) return <CircularProgress />;
  if (error) return <Alert severity="error">{error}</Alert>;

  return (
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
            <TableCell>Typ zadania</TableCell>
            <TableCell>Punkty</TableCell>
            <TableCell>
              <TableSortLabel
                active={orderBy === "isActive"}
                direction={order}
                onClick={() => requestSort("isActive")}
              >
                Status
              </TableSortLabel>
            </TableCell>
            <TableCell align="right">Akcje</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {templates.length === 0 && (
            <TableRow>
              <TableCell colSpan={5} align="center">
                Ten hotel nie ma jeszcze szablonów checklist.
              </TableCell>
            </TableRow>
          )}

          {sortedRows.map((template) => {
            const requiredCount = template.items.filter(
              (item) => item.isRequired,
            ).length;

            return (
              <TableRow key={template.id}>
                <TableCell>{template.name}</TableCell>
                <TableCell>
                  {housekeepingTaskTypeLabels[template.taskType]}
                </TableCell>
                <TableCell>
                  {template.items.length} (wymagane: {requiredCount})
                </TableCell>
                <TableCell>
                  {template.isActive ? (
                    <Chip label="Aktywny" color="success" size="small" />
                  ) : (
                    <Chip label="Nieaktywny" size="small" />
                  )}
                </TableCell>
                <TableCell align="right">
                  <Tooltip title="Edytuj">
                    <IconButton
                      aria-label={`Edytuj szablon ${template.name}`}
                      onClick={() => onEdit(template)}
                    >
                      <EditIcon />
                    </IconButton>
                  </Tooltip>
                  {template.isActive ? (
                    <Tooltip title="Dezaktywuj">
                      <IconButton
                        aria-label={`Dezaktywuj szablon ${template.name}`}
                        color="error"
                        onClick={() => onDeactivate(template)}
                      >
                        <BlockIcon />
                      </IconButton>
                    </Tooltip>
                  ) : (
                    <Tooltip title="Ustaw jako aktywny">
                      <IconButton
                        aria-label={`Ustaw jako aktywny szablon ${template.name}`}
                        color="success"
                        onClick={() => onActivate(template)}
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
