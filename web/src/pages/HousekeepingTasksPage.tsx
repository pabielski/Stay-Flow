import { useState } from "react";
import { Box, MenuItem, Stack, TextField, Typography } from "@mui/material";
import { useAuth } from "../features/auth/hooks/useAuth";
import { useHotels } from "../features/hotels/hooks/useHotels";
import { AssignTaskDialog } from "../features/housekeeping/components/AssignTaskDialog";
import { HousekeepingTasksList } from "../features/housekeeping/components/HousekeepingTasksList";
import { housekeepingTaskStatuses } from "../features/housekeeping/housekeepingStatuses";
import { useHousekeepingTasks } from "../features/housekeeping/hooks/useHousekeepingTasks";
import type {
  HousekeepingTask,
  HousekeepingTaskStatus,
} from "../features/housekeeping/types/housekeeping";
import { InspectTaskDialog } from "../features/housekeeping/components/InspectTaskDialog";
export function HousekeepingTasksPage() {
  const { user } = useAuth();

  const { hotels } = useHotels({ includeInactive: false });
  const [selectedHotelId, setSelectedHotelId] = useState<number | null>(
    user?.hotelId ?? null,
  );
  const hotelId = selectedHotelId ?? hotels[0]?.id ?? null;

  const [status, setStatus] = useState<HousekeepingTaskStatus | null>(null);
  const [date, setDate] = useState<string | null>(null);

  const { tasks, isLoading, error } = useHousekeepingTasks(hotelId, {
    status,
    date,
  });

  const [taskToAssign, setTaskToAssign] = useState<HousekeepingTask | null>(
    null,
  );
  const [taskToInspect, setTaskToInspect] = useState<HousekeepingTask | null>(
    null,
  );
  return (
    <Box>
      <Stack
        direction="row"
        sx={{ justifyContent: "space-between", alignItems: "center", mb: 2 }}
      >
        <Typography variant="h4" component="h1">
          Sprzątanie
        </Typography>
      </Stack>

      <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
        {hotels.length > 1 && (
          <TextField
            select
            label="Hotel"
            value={hotelId ?? ""}
            onChange={(e) => setSelectedHotelId(Number(e.target.value))}
            sx={{ minWidth: 240 }}
          >
            {hotels.map((hotel) => (
              <MenuItem key={hotel.id} value={hotel.id}>
                {hotel.name}
              </MenuItem>
            ))}
          </TextField>
        )}

        <TextField
          select
          label="Status"
          value={status ?? ""}
          onChange={(e) =>
            setStatus(
              e.target.value === ""
                ? null
                : (e.target.value as HousekeepingTaskStatus),
            )
          }
          sx={{ minWidth: 200 }}
        >
          <MenuItem value="">Wszystkie</MenuItem>
          {Object.entries(housekeepingTaskStatuses).map(([value, info]) => (
            <MenuItem key={value} value={value}>
              {info.label}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          type="date"
          label="Dzień"
          value={date ?? ""}
          onChange={(e) =>
            setDate(e.target.value === "" ? null : e.target.value)
          }
          slotProps={{ inputLabel: { shrink: true } }}
        />
      </Stack>

      <HousekeepingTasksList
        tasks={tasks}
        isLoading={isLoading}
        error={error}
        onAssign={setTaskToAssign}
        onInspect={setTaskToInspect}
      />

      {taskToAssign !== null && hotelId !== null && (
        <AssignTaskDialog
          task={taskToAssign}
          hotelId={hotelId}
          onClose={() => setTaskToAssign(null)}
        />
      )}
      {taskToInspect !== null && (
        <InspectTaskDialog
          task={taskToInspect}
          onClose={() => setTaskToInspect(null)}
        />
      )}
    </Box>
  );
}
