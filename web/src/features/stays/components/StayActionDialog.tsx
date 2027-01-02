import { ConfirmDialog } from "../../../components/ConfirmDialog";
import { formatDate, getTodayIsoDate } from "../../../lib/dates";
import { useCancelStay } from "../hooks/useCancelStay";
import { useCheckInStay } from "../hooks/useCheckInStay";
import { useCheckOutStay } from "../hooks/useCheckOutStay";
import { useMarkStayAsPaid } from "../hooks/useMarkStayAsPaid";
import type { PendingStayAction } from "../types/stay";
import { formatPrice } from "../../../lib/money";

type StayActionDialogProps = {
  pending: PendingStayAction | null;
  onClose: () => void;
};

function getConfirmTexts(pending: PendingStayAction) {
  const { stay } = pending;
  const guestName = `${stay.primaryGuest.firstName} ${stay.primaryGuest.lastName}`;

  if (pending.action === "check-in") {
    return {
      title: "Zameldowanie",
      message: `Zameldować gościa ${guestName} w pokoju ${stay.roomNumber}?`,
      confirmLabel: "Zamelduj",
    };
  }
  if (pending.action === "check-out") {
    const isEarlyDeparture = stay.checkOutDate > getTodayIsoDate();
    return {
      title: "Wymeldowanie",
      message: isEarlyDeparture
        ? `Gość ${guestName} wyjeżdża przed terminem (${formatDate(stay.checkOutDate)}). Pobyt zostanie skrócony do dzisiaj, a cena przeliczona za faktyczne noce. Pokój zostanie oznaczony jako do sprzątania.`
        : `Wymeldować gościa ${guestName} z pokoju ${stay.roomNumber}? Pokój zostanie oznaczony jako do sprzątania.`,
      confirmLabel: "Wymelduj",
    };
  }
  if (pending.action === "mark-paid") {
    return {
      title: "Płatność",
      message: `Oznaczyć pobyt gościa ${guestName} (pokój ${stay.roomNumber}) jako opłacony? Kwota: ${formatPrice(stay.totalPrice)}.`,
      confirmLabel: "Oznacz jako opłacony",
    };
  }
  return {
    title: "Anulowanie rezerwacji",
    message: `Anulować rezerwację gościa ${guestName} (pokój ${stay.roomNumber}, ${formatDate(stay.checkInDate)}-${formatDate(stay.checkOutDate)})? Termin zostanie zwolniony.`,
    confirmLabel: "Anuluj rezerwację",
  };
}

export function StayActionDialog({ pending, onClose }: StayActionDialogProps) {
  const checkInStay = useCheckInStay();
  const checkOutStay = useCheckOutStay();
  const cancelStay = useCancelStay();
  const markStayAsPaid = useMarkStayAsPaid();

  let activeMutation = checkInStay;
  if (pending?.action === "check-out") {
    activeMutation = checkOutStay;
  } else if (pending?.action === "cancel") {
    activeMutation = cancelStay;
  } else if (pending?.action === "mark-paid") {
    activeMutation = markStayAsPaid;
  }

  const close = () => {
    checkInStay.reset();
    checkOutStay.reset();
    cancelStay.reset();
    markStayAsPaid.reset();
    onClose();
  };

  const confirm = () => {
    if (pending === null) return;
    activeMutation.mutate(pending.stay.id, { onSuccess: close });
  };

  const texts = pending !== null ? getConfirmTexts(pending) : null;

  return (
    <ConfirmDialog
      open={pending !== null}
      title={texts?.title ?? ""}
      message={texts?.message ?? ""}
      confirmLabel={texts?.confirmLabel ?? ""}
      onConfirm={confirm}
      onClose={close}
      isPending={activeMutation.isPending}
      error={activeMutation.error?.message ?? null}
    />
  );
}
