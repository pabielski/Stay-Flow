import { ConfirmDialog } from "./ConfirmDialog";

type DiscardChangesDialogProps = {
  open: boolean;
  onDiscard: () => void;
  onCancel: () => void;
};

export function DiscardChangesDialog({
  open,
  onDiscard,
  onCancel,
}: DiscardChangesDialogProps) {
  return (
    <ConfirmDialog
      open={open}
      title="Niezapisane zmiany"
      message="Formularz zawiera niezapisane zmiany. Czy na pewno chcesz go zamknąć? Wpisane dane zostaną utracone."
      confirmLabel="Odrzuć zmiany"
      cancelLabel="Wróć do formularza"
      onConfirm={onDiscard}
      onClose={onCancel}
    />
  );
}
