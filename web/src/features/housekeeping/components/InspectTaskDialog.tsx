import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import ReplayIcon from "@mui/icons-material/Replay";
import { countMinutes, formatDate, formatTime } from "../../../lib/dates";
import { housekeepingTaskStatuses } from "../housekeepingStatuses";
import { useApproveHousekeepingTask } from "../hooks/useApproveHousekeepingTask";
import { useRequestHousekeepingRework } from "../hooks/useRequestHousekeepingRework";
import type { HousekeepingTask } from "../types/housekeeping";
import { ChecklistProgress } from "./ChecklistProgress";
import { DiscardChangesDialog } from "../../../components/DiscardChangesDialog";
import { useCloseGuard } from "../../../hooks/useCloseGuard";

type InspectTaskDialogProps = {
  task: HousekeepingTask;
  onClose: () => void;
};

function formatCleaningTime(task: HousekeepingTask): string {
  if (task.startedAt === null || task.completedAt === null) return "-";

  const minutes = countMinutes(task.startedAt, task.completedAt);
  return `${formatTime(task.startedAt)} - ${formatTime(task.completedAt)} (${minutes} min)`;
}

export function InspectTaskDialog({ task, onClose }: InspectTaskDialogProps) {
  const approveTask = useApproveHousekeepingTask();
  const requestRework = useRequestHousekeepingRework();

  const [notes, setNotes] = useState("");
  const [validationError, setValidationError] = useState<string | null>(null);

  const closeGuard = useCloseGuard(notes.trim() !== "", onClose);
  const status = housekeepingTaskStatuses[task.status];
  const isSaving = approveTask.isPending || requestRework.isPending;
  const actionError =
    approveTask.error?.message ?? requestRework.error?.message ?? null;

  const approve = () => {
    const trimmedNotes = notes.trim();
    approveTask.mutate(
      { id: task.id, notes: trimmedNotes === "" ? null : trimmedNotes },
      { onSuccess: onClose },
    );
  };

  const sendToRework = () => {
    const trimmedNotes = notes.trim();
    if (trimmedNotes === "") {
      setValidationError("Podaj uwagi, co trzeba poprawić.");
      return;
    }

    requestRework.mutate(
      { id: task.id, notes: trimmedNotes },
      { onSuccess: onClose },
    );
  };

  return (
    <>
      <Dialog
        open
        onClose={closeGuard.handleDialogClose}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Sprawdź pokój {task.roomNumber}</DialogTitle>

        <DialogContent>
          <Stack spacing={2.5}>
            <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
              <Chip label={status.label} color={status.color} size="small" />
              <Typography variant="body2" color="text.secondary">
                {formatDate(task.scheduledDate)}
              </Typography>
            </Stack>

            {actionError && <Alert severity="error">{actionError}</Alert>}

            <Stack direction="row" spacing={4}>
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Pokojowa
                </Typography>
                <Typography>{task.assignedToName ?? "-"}</Typography>
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Sprzątanie
                </Typography>
                <Typography>{formatCleaningTime(task)}</Typography>
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Checklista
                </Typography>
                <ChecklistProgress
                  done={task.checklistDone}
                  total={task.checklistTotal}
                />
              </Box>
            </Stack>

            {task.inspectionNotes && (
              <Alert severity="info">
                Poprzednie uwagi: {task.inspectionNotes}
              </Alert>
            )}

            <TextField
              label="Uwagi"
              multiline
              minRows={3}
              value={notes}
              onChange={(e) => {
                setNotes(e.target.value);
                setValidationError(null);
              }}
              error={validationError !== null}
              helperText={validationError}
            />
          </Stack>
        </DialogContent>

        <DialogActions>
          <Button onClick={closeGuard.requestClose} disabled={isSaving}>
            Anuluj
          </Button>
          <Button
            color="error"
            variant="outlined"
            startIcon={<ReplayIcon />}
            onClick={sendToRework}
            loading={requestRework.isPending}
            disabled={isSaving}
          >
            Do poprawki
          </Button>
          <Button
            color="success"
            variant="contained"
            startIcon={<CheckCircleOutlinedIcon />}
            onClick={approve}
            loading={approveTask.isPending}
            disabled={isSaving}
          >
            Pokój gotowy
          </Button>
        </DialogActions>
      </Dialog>
      <DiscardChangesDialog
        open={closeGuard.isConfirmOpen}
        onDiscard={closeGuard.confirmDiscard}
        onCancel={closeGuard.cancelDiscard}
      />
    </>
  );
}
