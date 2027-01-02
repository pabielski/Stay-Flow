import { Avatar, Box, Card, Stack, Typography } from "@mui/material";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PersonOutlineIcon from "@mui/icons-material/PersonOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import StickyNote2OutlinedIcon from "@mui/icons-material/StickyNote2Outlined";
import { SectionTitle } from "../../../components/SectionTitle";
import type { StayDetails } from "../types/stay";

type StayGuestSectionProps = {
  stay: StayDetails;
};

export function StayGuestSection({ stay }: StayGuestSectionProps) {
  const guest = stay.primaryGuest;
  const initials = guest.firstName[0] + guest.lastName[0];

  return (
    <Card>
      <SectionTitle icon={<PersonOutlineIcon />} title="Gość" />

      <Box sx={{ p: 2.5 }}>
        <Stack
          direction="row"
          spacing={1.5}
          sx={{ alignItems: "center", mb: 2 }}
        >
          <Avatar sx={{ bgcolor: "primary.main", fontSize: 15 }}>
            {initials}
          </Avatar>
          <Box>
            <Typography variant="body2">
              {guest.firstName} {guest.lastName}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Gość główny
            </Typography>
          </Box>
        </Stack>

        <Stack spacing={1}>
          <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
            <EmailOutlinedIcon fontSize="small" color="disabled" />
            <Typography variant="body2">{guest.email ?? "—"}</Typography>
          </Stack>
          <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
            <PhoneOutlinedIcon fontSize="small" color="disabled" />
            <Typography variant="body2">{guest.phone ?? "—"}</Typography>
          </Stack>
        </Stack>
      </Box>

      <Box sx={{ borderTop: 1, borderColor: "divider" }}>
        <SectionTitle
          icon={<StickyNote2OutlinedIcon />}
          title="Uwagi recepcji"
        />
      </Box>

      <Box sx={{ p: 2.5 }}>
        {stay.notes ? (
          <Typography variant="body2" sx={{ whiteSpace: "pre-line" }}>
            {stay.notes}
          </Typography>
        ) : (
          <Typography variant="body2" color="text.secondary">
            Brak uwag
          </Typography>
        )}
      </Box>
    </Card>
  );
}
