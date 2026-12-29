import { useState } from "react";
import { useNavigate } from "react-router";
import {
  Box,
  Button,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { ConfirmDialog } from "../components/ConfirmDialog";
import { useAuth } from "../features/auth/hooks/useAuth";
import { useHotels } from "../features/hotels/hooks/useHotels";
import { ChecklistTemplatesTable } from "../features/housekeeping/components/ChecklistTemplatesTable";
import { useActivateChecklistTemplate } from "../features/housekeeping/hooks/useActivateChecklistTemplate";
import { useChecklistTemplates } from "../features/housekeeping/hooks/useChecklistTemplates";
import { useDeactivateChecklistTemplate } from "../features/housekeeping/hooks/useDeactivateChecklistTemplate";
import { housekeepingTaskTypeLabels } from "../features/housekeeping/housekeepingTaskTypes";
import type { ChecklistTemplate } from "../features/housekeeping/types/checklistTemplate";

export function ChecklistTemplatesPage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const { hotels } = useHotels({ includeInactive: false });
  const [selectedHotelId, setSelectedHotelId] = useState<number | null>(
    user?.hotelId ?? null,
  );
  const hotelId = selectedHotelId ?? hotels[0]?.id ?? null;

  const { templates, isLoading, error } = useChecklistTemplates(hotelId);

  const [templateToActivate, setTemplateToActivate] =
    useState<ChecklistTemplate | null>(null);
  const [templateToDeactivate, setTemplateToDeactivate] =
    useState<ChecklistTemplate | null>(null);
  const activateTemplate = useActivateChecklistTemplate();
  const deactivateTemplate = useDeactivateChecklistTemplate();

  // The template that will be turned off when the chosen one is activated (same task type).
  const currentlyActive =
    templateToActivate === null
      ? undefined
      : templates.find(
          (t) =>
            t.isActive &&
            t.taskType === templateToActivate.taskType &&
            t.id !== templateToActivate.id,
        );

  const closeActivate = () => {
    setTemplateToActivate(null);
    activateTemplate.reset();
  };

  const confirmActivate = () => {
    if (templateToActivate === null) {
      return;
    }
    activateTemplate.mutate(templateToActivate.id, {
      onSuccess: closeActivate,
    });
  };

  const closeDeactivate = () => {
    setTemplateToDeactivate(null);
    deactivateTemplate.reset();
  };

  const confirmDeactivate = () => {
    if (templateToDeactivate === null) {
      return;
    }
    deactivateTemplate.mutate(templateToDeactivate.id, {
      onSuccess: closeDeactivate,
    });
  };

  let activateMessage = "";
  if (templateToActivate !== null) {
    const typeLabel = housekeepingTaskTypeLabels[templateToActivate.taskType];
    activateMessage = `Szablon „${templateToActivate.name}” będzie używany dla nowych zadań typu „${typeLabel}”.`;
    if (currentlyActive !== undefined) {
      activateMessage += ` Obecny szablon „${currentlyActive.name}” zostanie wyłączony.`;
    }
    activateMessage += " Zadania już utworzone się nie zmienią.";
  }

  return (
    <Box>
      <Stack
        direction="row"
        sx={{ justifyContent: "space-between", alignItems: "center", mb: 2 }}
      >
        <Typography variant="h4" component="h1">
          Szablony checklist
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          disabled={hotelId === null}
          onClick={() =>
            navigate(`/housekeeping/templates/new?hotelId=${hotelId}`)
          }
        >
          Nowy szablon
        </Button>
      </Stack>

      {hotels.length > 1 && (
        <TextField
          select
          label="Hotel"
          value={hotelId ?? ""}
          onChange={(e) => setSelectedHotelId(Number(e.target.value))}
          sx={{ minWidth: 240, mb: 2 }}
        >
          {hotels.map((hotel) => (
            <MenuItem key={hotel.id} value={hotel.id}>
              {hotel.name}
            </MenuItem>
          ))}
        </TextField>
      )}

      <ChecklistTemplatesTable
        templates={templates}
        isLoading={isLoading}
        error={error}
        onEdit={(template) =>
          navigate(`/housekeeping/templates/${template.id}`)
        }
        onActivate={setTemplateToActivate}
        onDeactivate={setTemplateToDeactivate}
      />

      <ConfirmDialog
        open={templateToActivate !== null}
        title="Aktywacja szablonu"
        message={activateMessage}
        confirmLabel="Ustaw jako aktywny"
        confirmColor="success"
        onConfirm={confirmActivate}
        onClose={closeActivate}
        isPending={activateTemplate.isPending}
        error={activateTemplate.error?.message ?? null}
      />

      <ConfirmDialog
        open={templateToDeactivate !== null}
        title="Dezaktywacja szablonu"
        message={`Czy na pewno chcesz wyłączyć szablon „${templateToDeactivate?.name}”? Dopóki nie aktywujesz innego, nowe zadania sprzątania będą tworzone bez checklisty.`}
        confirmLabel="Dezaktywuj"
        onConfirm={confirmDeactivate}
        onClose={closeDeactivate}
        isPending={deactivateTemplate.isPending}
        error={deactivateTemplate.error?.message ?? null}
      />
    </Box>
  );
}
