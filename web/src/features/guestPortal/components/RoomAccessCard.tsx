import { Box, Card, Stack, Typography } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import HourglassEmptyOutlinedIcon from "@mui/icons-material/HourglassEmptyOutlined";
import KeyOutlinedIcon from "@mui/icons-material/KeyOutlined";
import type { GuestPortal } from "../types/guestPortal";

type RoomAccessCardProps = {
  portal: GuestPortal;
};

type Condition = {
  isMet: boolean;
  metLabel: string;
  waitingLabel: string;
};

export function RoomAccessCard({ portal }: RoomAccessCardProps) {
  const access = portal.accessStatus;

  if (access.canShowCode) {
    return (
      <Card sx={{ p: 3, textAlign: "center" }}>
        <KeyOutlinedIcon color="primary" sx={{ fontSize: 40 }} />
        <Typography variant="h6" component="h2" sx={{ mt: 1 }}>
          Pokój {portal.roomNumber}
        </Typography>
        <Typography color="text.secondary">Kod do drzwi</Typography>
        <Typography
          sx={{
            fontFamily: "monospace",
            fontSize: 40,
            fontWeight: 700,
            letterSpacing: 8,
            my: 1,
          }}
        >
          {portal.roomAccessCode}
        </Typography>
        <Typography color="text.secondary">Miłego pobytu!</Typography>
      </Card>
    );
  }

  const checkInTime = portal.hotelCheckInTime.slice(0, 5);
  const conditions: Condition[] = [
    {
      isMet: access.isCheckedIn,
      metLabel: "Odprawa wykonana",
      waitingLabel: "Odprawa w toku",
    },
    {
      isMet: access.isPaid,
      metLabel: "Płatność rozliczona",
      waitingLabel: "Płatność do rozliczenia w recepcji",
    },
    {
      isMet: access.isRoomReady,
      metLabel: "Pokój przygotowany",
      waitingLabel: "Pokój jest w trakcie przygotowania",
    },
    {
      isMet: access.isCheckInTimeReached,
      metLabel: `Pokoje wydajemy od ${checkInTime}`,
      waitingLabel: `Pokoje wydajemy od ${checkInTime}`,
    },
  ];

  return (
    <Card sx={{ p: 3 }}>
      <Typography variant="h6" component="h2">
        Jesteś zameldowany
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 2 }}>
        Kod do pokoju pojawi się tutaj, gdy wszystko będzie gotowe.
      </Typography>

      <Stack spacing={1.5}>
        {conditions.map((condition) => (
          <Stack
            key={condition.metLabel}
            direction="row"
            spacing={1.5}
            sx={{ alignItems: "center" }}
          >
            <Box sx={{ display: "flex" }}>
              {condition.isMet ? (
                <CheckCircleIcon color="success" />
              ) : (
                <HourglassEmptyOutlinedIcon color="warning" />
              )}
            </Box>
            <Typography
              color={condition.isMet ? "text.primary" : "text.secondary"}
            >
              {condition.isMet ? condition.metLabel : condition.waitingLabel}
            </Typography>
          </Stack>
        ))}
      </Stack>
    </Card>
  );
}
