import { useState } from "react";
import {
  Alert,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  Stack,
  TextField,
} from "@mui/material";
import { useAssignHousekeepingTask } from "../hooks/useAssignHousekeepingTask";
import { useHousekeepingStaff } from "../hooks/useHousekeepingStaff";
import type { HousekeepingTask } from "../types/housekeeping";
import { DiscardChangesDialog } from "../../../components/DiscardChangesDialog";
import { useCloseGuard } from "../../../hooks/useCloseGuard";
type AssignTaskDialogProps = {
  task: HousekeepingTask;
  hotelId: number;
  onClose: () => void;
};

export function AssignTaskDialog({
  task,
  hotelId,
  onClose,
}: AssignTaskDialogProps) {
  const { staff, isLoading, error } = useHousekeepingStaff(hotelId);
  const assignTask = useAssignHousekeepingTask();

  const initialUserId =
    task.assignedToUserId !== null ? String(task.assignedToUserId) : "";
  const [selectedUserId, setSelectedUserId] = useState<string>(initialUserId);
  const [validationError, setValidationError] = useState<string | null>(null);

  const closeGuard = useCloseGuard(selectedUserId !== initialUserId, onClose);

  const save = () => {
    if (selectedUserId === "") {
      setValidationError("Wybierz pokojową.");
      return;
    }

    assignTask.mutate(
      { id: task.id, userId: Number(selectedUserId) },
      { onSuccess: onClose },
    );
  };

  return (
    <>
      <Dialog
        open
        onClose={closeGuard.handleDialogClose}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle>Przydział zadania - pokój {task.roomNumber}</DialogTitle>

        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            {assignTask.error && (
              <Alert severity="error">{assignTask.error.message}</Alert>
            )}

            {isLoading && <CircularProgress size={24} />}

            {error && <Alert severity="error">{error}</Alert>}

            {!isLoading && !error && staff.length === 0 && (
              <Alert severity="info">
                W tym hotelu nie ma aktywnych pokojowych. Dodaj konto w module
                „Użytkownicy”.
              </Alert>
            )}

            {staff.length > 0 && (
              <TextField
                select
                label="Pokojowa"
                required
                value={selectedUserId}
                onChange={(e) => {
                  setSelectedUserId(e.target.value);
                  setValidationError(null);
                }}
                error={validationError !== null}
                helperText={validationError ?? ""}
              >
                {staff.map((member) => (
                  <MenuItem key={member.id} value={String(member.id)}>
                    {member.fullName}
                  </MenuItem>
                ))}
              </TextField>
            )}
          </Stack>
        </DialogContent>

        <DialogActions>
          <Button onClick={closeGuard.requestClose}>Anuluj</Button>
          <Button
            variant="contained"
            onClick={save}
            disabled={assignTask.isPending || staff.length === 0}
          >
            Przydziel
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
