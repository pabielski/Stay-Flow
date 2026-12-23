import { useState } from "react";

export function useCloseGuard(isDirty: boolean, onClose: () => void) {
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const requestClose = () => {
    if (isDirty) {
      setIsConfirmOpen(true);
      return;
    }
    onClose();
  };

  const handleDialogClose = (
    _event: object,
    reason: "backdropClick" | "escapeKeyDown",
  ) => {
    if (reason === "backdropClick") {
      return;
    }
    requestClose();
  };

  const confirmDiscard = () => {
    setIsConfirmOpen(false);
    onClose();
  };

  const cancelDiscard = () => {
    setIsConfirmOpen(false);
  };

  return {
    requestClose,
    handleDialogClose,
    isConfirmOpen,
    confirmDiscard,
    cancelDiscard,
  };
}
