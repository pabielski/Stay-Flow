import type { ReactNode } from "react";
import {
  Box,
  Button,
  Card,
  Chip,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import LoginIcon from "@mui/icons-material/Login";
import LogoutIcon from "@mui/icons-material/Logout";
import MeetingRoomOutlinedIcon from "@mui/icons-material/MeetingRoomOutlined";
import NightsStayOutlinedIcon from "@mui/icons-material/NightsStayOutlined";
import PaymentsOutlinedIcon from "@mui/icons-material/PaymentsOutlined";
import { countNights, formatDate } from "../../../lib/dates";
import { paymentStatuses } from "../stayStatuses";
import type { StayDetails } from "../types/stay";
import { formatPrice } from "../../../lib/money";

type StaySummarySectionProps = {
  stay: StayDetails;
  onMarkAsPaid: () => void;
};

type FactProps = {
  icon: ReactNode;
  label: string;
  value: ReactNode;
  hint?: string;
  action?: ReactNode;
};

function Fact({ icon, label, value, hint, action }: FactProps) {
  return (
    <Box sx={{ flex: 1, px: 2.5, py: 2 }}>
      <Stack
        direction="row"
        spacing={0.75}
        sx={{ alignItems: "center", color: "text.secondary", mb: 0.5 }}
      >
        {icon}
        <Typography variant="caption">{label}</Typography>
      </Stack>
      <Typography variant="subtitle1" component="div" sx={{ fontWeight: 600 }}>
        {value}
      </Typography>
      {hint && (
        <Typography variant="caption" color="text.secondary">
          {hint}
        </Typography>
      )}
      {action && <Box sx={{ mt: 0.5 }}>{action}</Box>}
    </Box>
  );
}

export function StaySummarySection({
  stay,
  onMarkAsPaid,
}: StaySummarySectionProps) {
  const payment = paymentStatuses[stay.paymentStatus];
  const nights = countNights(stay.checkInDate, stay.checkOutDate);
  const iconSx = { fontSize: 16 };

  const canMarkAsPaid =
    stay.paymentStatus === "unpaid" && stay.status !== "cancelled";

  return (
    <Card>
      <Stack
        direction="row"
        divider={<Divider orientation="vertical" flexItem />}
      >
        <Fact
          icon={<MeetingRoomOutlinedIcon sx={iconSx} />}
          label="Pokój"
          value={stay.roomNumber}
        />
        <Fact
          icon={<LoginIcon sx={iconSx} />}
          label="Przyjazd"
          value={formatDate(stay.checkInDate)}
        />
        <Fact
          icon={<LogoutIcon sx={iconSx} />}
          label="Wyjazd"
          value={formatDate(stay.checkOutDate)}
        />
        <Fact
          icon={<NightsStayOutlinedIcon sx={iconSx} />}
          label="Noce"
          value={nights}
        />
        <Fact
          icon={<PaymentsOutlinedIcon sx={iconSx} />}
          label="Do zapłaty"
          value={
            <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
              <span>{formatPrice(stay.totalPrice)}</span>
              <Chip label={payment.label} color={payment.color} size="small" />
            </Stack>
          }
          hint={`${nights} × ${formatPrice(stay.pricePerNight)}`}
          action={
            canMarkAsPaid && (
              <Button size="small" onClick={onMarkAsPaid} sx={{ ml: -0.5 }}>
                Oznacz jako opłacony
              </Button>
            )
          }
        />
      </Stack>
    </Card>
  );
}
