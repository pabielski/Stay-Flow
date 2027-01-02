import { useParams } from "react-router";
import {
  Alert,
  Card,
  CircularProgress,
  Stack,
  Typography,
} from "@mui/material";
import { DetailRow } from "../components/DetailRow";
import { OnlineCheckInForm } from "../features/guestPortal/components/OnlineCheckInForm";
import { RoomAccessCard } from "../features/guestPortal/components/RoomAccessCard";
import { useGuestPortal } from "../features/guestPortal/hooks/useGuestPortal";
import { useSubmitOnlineCheckIn } from "../features/guestPortal/hooks/useSubmitOnlineCheckIn";
import type { SubmitOnlineCheckInRequest } from "../features/guestPortal/types/guestPortal";
import type { OnlineCheckInFormValues } from "../features/guestPortal/validation/onlineCheckInSchema";
import { formatDate } from "../lib/dates";
import type { PaymentMethod } from "../features/guestPortal/types/guestPortal";
function emptyToNull(value: string): string | null {
  return value === "" ? null : value;
}

function toRequest(
  values: OnlineCheckInFormValues,
  termsPageId: number,
): SubmitOnlineCheckInRequest {
  let estimatedArrivalTime: string | null = null;
  let paymentMethod: PaymentMethod | null = null;
  if (values.paymentMethod === "blik" || values.paymentMethod === "offline") {
    paymentMethod = values.paymentMethod;
  }
  if (values.estimatedArrivalTime !== "") {
    estimatedArrivalTime =
      values.estimatedArrivalTime.length === 5
        ? `${values.estimatedArrivalTime}:00`
        : values.estimatedArrivalTime;
  }

  return {
    firstName: values.firstName,
    lastName: values.lastName,
    email: emptyToNull(values.email),
    phone: emptyToNull(values.phone),
    termsPageId,
    acceptTerms: values.acceptTerms,
    estimatedArrivalTime,
    guestNotes: emptyToNull(values.guestNotes),
    paymentMethod,
  };
}

export function GuestPortalPage() {
  const { token } = useParams<{ token: string }>();
  const { portal, isLoading, error } = useGuestPortal(token);
  const submitCheckIn = useSubmitOnlineCheckIn(token ?? "");

  if (isLoading) return <CircularProgress />;
  if (error) return <Alert severity="error">{error}</Alert>;
  if (portal === null) return null;

  let content;
  if (portal.status === "checked_in") {
    content = <RoomAccessCard portal={portal} />;
  } else if (portal.status === "checked_out") {
    content = (
      <Alert severity="info">
        Pobyt został zakończony. Dziękujemy i zapraszamy ponownie!
      </Alert>
    );
  } else if (portal.canCheckInOnline && portal.terms !== null) {
    const termsPageId = portal.terms.id;
    content = (
      <OnlineCheckInForm
        guest={portal.primaryGuest}
        terms={portal.terms}
        privacyPolicy={portal.privacyPolicy}
        totalPrice={portal.totalPrice}
        requiresPayment={!portal.accessStatus.isPaid}
        isSubmitting={submitCheckIn.isPending}
        error={submitCheckIn.error?.message ?? null}
        onSubmit={(values) =>
          submitCheckIn.mutate(toRequest(values, termsPageId))
        }
      />
    );
  } else {
    content = (
      <Alert severity="info">
        {portal.checkInBlockReason ?? "Zameldowanie online jest niedostępne."} W
        razie pytań skontaktuj się z recepcją.
      </Alert>
    );
  }

  return (
    <Stack spacing={2}>
      <Card sx={{ p: 3 }}>
        <Typography variant="overline" color="text.secondary">
          {portal.hotelName}
        </Typography>
        <Typography variant="h5" component="h1" sx={{ fontWeight: 700, mb: 1 }}>
          Dzień dobry, {portal.primaryGuest.firstName}!
        </Typography>

        <Stack spacing={1}>
          <DetailRow label="Twój pobyt">
            {formatDate(portal.checkInDate)} - {formatDate(portal.checkOutDate)}
          </DetailRow>
          <DetailRow label="Adres">
            {portal.hotelAddress}, {portal.hotelCity}
          </DetailRow>
          {portal.hotelPhone !== null && (
            <DetailRow label="Recepcja">{portal.hotelPhone}</DetailRow>
          )}
        </Stack>
      </Card>

      {content}
    </Stack>
  );
}
