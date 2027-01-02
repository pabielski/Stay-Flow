import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Stack,
  Typography,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import EditIcon from "@mui/icons-material/Edit";
import LoginIcon from "@mui/icons-material/Login";
import LogoutIcon from "@mui/icons-material/Logout";
import { useStay } from "../features/stays/hooks/useStay";
import { stayStatuses } from "../features/stays/stayStatuses";
import { StaySummarySection } from "../features/stays/components/StaySummarySection";
import { StayGuestSection } from "../features/stays/components/StayGuestSection";
import { StayCheckInSection } from "../features/stays/components/StayCheckInSection";
import { StayActionDialog } from "../features/stays/components/StayActionDialog";
import { StayFormDialog } from "../features/stays/components/StayFormDialog";
import type {
  PendingStayAction,
  StayAction,
} from "../features/stays/types/stay";

export function StayDetailsPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const stayId = Number(id);
  const isValidId = Number.isInteger(stayId) && stayId > 0;

  const { stay, isLoading, error } = useStay(isValidId ? stayId : null);
  console.log(stay);
  const [pendingAction, setPendingAction] = useState<PendingStayAction | null>(
    null,
  );
  const [isFormOpen, setIsFormOpen] = useState(false);

  if (!isValidId) return <Alert severity="error">Pobyt nie istnieje.</Alert>;
  if (isLoading) return <CircularProgress />;
  if (error) return <Alert severity="error">{error}</Alert>;
  if (stay === null) return <Alert severity="error">Pobyt nie istnieje.</Alert>;

  const status = stayStatuses[stay.status];
  const openAction = (action: StayAction) => setPendingAction({ stay, action });

  return (
    <Box sx={{ maxWidth: 1280 }}>
      <Button
        size="small"
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate("/stays")}
        sx={{ mb: 1, ml: -1, color: "text.secondary" }}
      >
        Pobyty
      </Button>

      <Stack
        direction="row"
        spacing={1.5}
        useFlexGap
        sx={{ alignItems: "center", flexWrap: "wrap", mb: 2.5 }}
      >
        <Typography variant="h5" component="h1" sx={{ fontWeight: 700 }}>
          {stay.primaryGuest.firstName} {stay.primaryGuest.lastName}
        </Typography>
        <Chip label={status.label} color={status.color} size="small" />

        <Stack direction="row" spacing={1} sx={{ ml: "auto" }}>
          {stay.status === "expected" && (
            <Button color="error" onClick={() => openAction("cancel")}>
              Anuluj rezerwację
            </Button>
          )}
          <Button
            variant="outlined"
            startIcon={<EditIcon />}
            onClick={() => setIsFormOpen(true)}
          >
            Edytuj
          </Button>
          {stay.status === "expected" && (
            <Button
              variant="contained"
              startIcon={<LoginIcon />}
              onClick={() => openAction("check-in")}
            >
              Zamelduj
            </Button>
          )}
          {stay.status === "checked_in" && (
            <Button
              variant="contained"
              startIcon={<LogoutIcon />}
              onClick={() => openAction("check-out")}
            >
              Wymelduj
            </Button>
          )}
        </Stack>
      </Stack>

      <StaySummarySection
        stay={stay}
        onMarkAsPaid={() => openAction("mark-paid")}
      />

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "2fr 1fr" },
          gap: 2,
          mt: 2,
          alignItems: "start",
        }}
      >
        <StayGuestSection stay={stay} />
        <StayCheckInSection stay={stay} />
      </Box>

      <StayActionDialog
        pending={pendingAction}
        onClose={() => setPendingAction(null)}
      />
      {isFormOpen && (
        <StayFormDialog
          open
          hotelId={stay.hotelId}
          stay={stay}
          onClose={() => setIsFormOpen(false)}
        />
      )}
    </Box>
  );
}
