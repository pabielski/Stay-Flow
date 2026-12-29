import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Alert, Button, Paper, Stack, Typography } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { DiscardChangesDialog } from "../../../components/DiscardChangesDialog";
import { FormTextField } from "../../../components/form/FormTextField";
import { useCloseGuard } from "../../../hooks/useCloseGuard";
import {
  contentPageSchema,
  type ContentPageFormValues,
} from "../validation/contentPageSchema";

type ContentPageFormProps = {
  title: string;
  defaultValues: ContentPageFormValues;
  isSaving: boolean;
  error: string | null;
  onSubmit: (values: ContentPageFormValues) => void;
  onCancel: () => void;
};

export function ContentPageForm({
  title,
  defaultValues,
  isSaving,
  error,
  onSubmit,
  onCancel,
}: ContentPageFormProps) {
  const {
    control,
    handleSubmit,
    formState: { isDirty },
  } = useForm<ContentPageFormValues>({
    resolver: yupResolver(contentPageSchema),
    defaultValues,
  });

  const closeGuard = useCloseGuard(isDirty, onCancel);

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <Button
          size="small"
          startIcon={<ArrowBackIcon />}
          onClick={closeGuard.requestClose}
          sx={{ mb: 1, ml: -1, color: "text.secondary" }}
        >
          Treści dla gości
        </Button>

        <Stack
          direction="row"
          sx={{ justifyContent: "space-between", alignItems: "center", mb: 2 }}
        >
          <Typography variant="h4" component="h1">
            {title}
          </Typography>

          <Stack direction="row" spacing={1}>
            <Button onClick={closeGuard.requestClose}>Anuluj</Button>
            <Button
              type="submit"
              variant="contained"
              loading={isSaving}
              disabled={!isDirty}
            >
              Zapisz jako nową wersję
            </Button>
          </Stack>
        </Stack>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
          <Stack spacing={2}>
            <FormTextField
              control={control}
              name="title"
              label="Tytuł"
              required
              sx={{ maxWidth: { sm: 420 } }}
            />
            <FormTextField
              control={control}
              name="content"
              label="Treść"
              required
              multiline
              minRows={14}
              helperText="Nowe linie zostaną zachowane – każdy akapit lub punkt zacznij od nowej linii."
            />
          </Stack>
        </Paper>
      </form>

      <DiscardChangesDialog
        open={closeGuard.isConfirmOpen}
        onDiscard={closeGuard.confirmDiscard}
        onCancel={closeGuard.cancelDiscard}
      />
    </>
  );
}
