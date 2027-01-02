import { useState } from "react";
import { Alert, Button, Card, Chip, Stack, Typography } from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import HowToRegOutlinedIcon from "@mui/icons-material/HowToRegOutlined";
import KeyOutlinedIcon from "@mui/icons-material/KeyOutlined";
import LanguageIcon from "@mui/icons-material/Language";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import { DetailRow } from "../../../components/DetailRow";
import { SectionTitle } from "../../../components/SectionTitle";
import { formatDateTime } from "../../../lib/dates";
import type { StayDetails } from "../types/stay";

type StayCheckInSectionProps = {
  stay: StayDetails;
};

export function StayCheckInSection({ stay }: StayCheckInSectionProps) {
  const [isCopied, setIsCopied] = useState(false);

  const portalUrl = `${window.location.origin}/portal/${stay.checkInToken}`;
  const isPortalActive =
    stay.status === "expected" || stay.status === "checked_in";
  const checkIn = stay.onlineCheckIn;

  const copyPortalUrl = async () => {
    await navigator.clipboard.writeText(portalUrl);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  let methodChip = null;
  if (checkIn?.method === "online") {
    methodChip = (
      <Chip size="small" color="info" icon={<LanguageIcon />} label="Online" />
    );
  } else if (checkIn?.method === "manual") {
    methodChip = (
      <Chip
        size="small"
        color="secondary"
        icon={<StorefrontOutlinedIcon />}
        label="W recepcji"
      />
    );
  }

  return (
    <Card>
      <SectionTitle
        icon={<HowToRegOutlinedIcon />}
        title="Zameldowanie"
        action={methodChip}
      />

      <Stack spacing={2} sx={{ p: 2.5 }}>
        {checkIn === null ? (
          <Alert severity="info" variant="outlined">
            {stay.status === "cancelled"
              ? "Rezerwacja została anulowana przed zameldowaniem."
              : "Gość jeszcze się nie zameldował."}
          </Alert>
        ) : (
          <Stack spacing={1}>
            <DetailRow label="Zameldowano">
              {formatDateTime(checkIn.completedAt)}
            </DetailRow>
            {checkIn.estimatedArrivalTime && (
              <DetailRow label="Przyjazd ok.">
                {checkIn.estimatedArrivalTime.slice(0, 5)}
              </DetailRow>
            )}
            {checkIn.termsVersion !== null && (
              <DetailRow label="Regulamin">
                wersja {checkIn.termsVersion}
              </DetailRow>
            )}
            {checkIn.guestNotes && (
              <DetailRow label="Uwagi gościa">{checkIn.guestNotes}</DetailRow>
            )}
          </Stack>
        )}

        {isPortalActive && stay.roomAccessCode !== null && (
          <Stack
            direction="row"
            spacing={1.5}
            sx={{
              alignItems: "center",
              width: "fit-content",
              px: 2,
              py: 1,
              borderRadius: 2,
              bgcolor: "grey.100",
            }}
          >
            <KeyOutlinedIcon color="primary" fontSize="small" />
            <Typography variant="body2" color="text.secondary">
              Kod do pokoju
            </Typography>
            <Typography
              sx={{
                fontFamily: "monospace",
                letterSpacing: 4,
                fontWeight: 700,
              }}
            >
              {stay.roomAccessCode}
            </Typography>
          </Stack>
        )}

        {isPortalActive && (
          <Stack
            direction="row"
            sx={{ alignItems: "center", justifyContent: "space-between" }}
          >
            <Typography variant="body2" color="text.secondary">
              Link do portalu gościa
            </Typography>
            <Button
              variant="outlined"
              size="small"
              startIcon={<ContentCopyIcon />}
              onClick={copyPortalUrl}
            >
              {isCopied ? "Skopiowano" : "Kopiuj"}
            </Button>
          </Stack>
        )}
      </Stack>
    </Card>
  );
}
