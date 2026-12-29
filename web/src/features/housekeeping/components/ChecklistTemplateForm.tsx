import { Controller, useFieldArray, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  Alert,
  Button,
  Chip,
  IconButton,
  MenuItem,
  Paper,
  Stack,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import { DiscardChangesDialog } from "../../../components/DiscardChangesDialog";
import { FormTextField } from "../../../components/form/FormTextField";
import { useCloseGuard } from "../../../hooks/useCloseGuard";
import { housekeepingTaskTypeLabels } from "../housekeepingTaskTypes";
import {
  checklistTemplateSchema,
  type ChecklistTemplateFormValues,
} from "../validation/checklistTemplateSchema";

type ChecklistTemplateFormProps = {
  title: string;
  isActive: boolean | null;
  defaultValues: ChecklistTemplateFormValues;
  isSaving: boolean;
  error: string | null;
  onSubmit: (values: ChecklistTemplateFormValues) => void;
  onCancel: () => void;
};

const inlineInputSx = {
  "& .MuiInput-root::before, & .MuiInput-root:hover:not(.Mui-disabled)::before":
    { borderBottom: "none" },
};

export function ChecklistTemplateForm({
  title,
  isActive,
  defaultValues,
  isSaving,
  error,
  onSubmit,
  onCancel,
}: ChecklistTemplateFormProps) {
  const {
    control,
    handleSubmit,
    formState: { isDirty },
  } = useForm<ChecklistTemplateFormValues>({
    resolver: yupResolver(checklistTemplateSchema),
    defaultValues,
  });

  const { fields, append, remove, swap } = useFieldArray({
    control,
    name: "items",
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
          Szablony checklist
        </Button>

        <Stack
          direction="row"
          sx={{ justifyContent: "space-between", alignItems: "center", mb: 2 }}
        >
          <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
            <Typography variant="h4" component="h1">
              {title}
            </Typography>
            {isActive === true && (
              <Chip label="Aktywny" color="success" size="small" />
            )}
            {isActive === false && <Chip label="Nieaktywny" size="small" />}
          </Stack>

          <Stack direction="row" spacing={1}>
            <Button onClick={closeGuard.requestClose}>Anuluj</Button>
            <Button type="submit" variant="contained" loading={isSaving}>
              Zapisz
            </Button>
          </Stack>
        </Stack>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{ mb: 3 }}
        >
          <FormTextField
            control={control}
            name="name"
            label="Nazwa szablonu"
            required
            sx={{ maxWidth: { sm: 420 } }}
          />
          <FormTextField
            control={control}
            name="taskType"
            label="Typ zadania"
            select
            required
            sx={{ maxWidth: { sm: 240 } }}
          >
            {Object.entries(housekeepingTaskTypeLabels).map(
              ([value, label]) => (
                <MenuItem key={value} value={value}>
                  {label}
                </MenuItem>
              ),
            )}
          </FormTextField>
        </Stack>

        <Stack
          direction="row"
          sx={{ justifyContent: "space-between", alignItems: "center", mb: 1 }}
        >
          <Typography variant="h6" component="h2">
            Punkty checklisty
          </Typography>
          <Button
            startIcon={<AddIcon />}
            onClick={() => append({ description: "", isRequired: true })}
          >
            Dodaj punkt
          </Button>
        </Stack>

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={{ width: 56 }}>Lp.</TableCell>
                <TableCell>Czynność</TableCell>
                <TableCell align="center" sx={{ width: 120 }}>
                  Wymagany
                </TableCell>
                <TableCell align="right" sx={{ width: 140 }}>
                  Akcje
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {fields.map((field, index) => (
                <TableRow key={field.id}>
                  <TableCell sx={{ color: "text.secondary" }}>
                    {index + 1}
                  </TableCell>
                  <TableCell>
                    <FormTextField
                      control={control}
                      name={`items.${index}.description`}
                      variant="standard"
                      placeholder="Opisz czynność, np. Wymiana ręczników"
                      sx={inlineInputSx}
                      slotProps={{
                        htmlInput: {
                          "aria-label": `Czynność ${index + 1}`,
                        },
                      }}
                    />
                  </TableCell>
                  <TableCell align="center">
                    <Controller
                      control={control}
                      name={`items.${index}.isRequired`}
                      render={({ field: { value, onChange } }) => (
                        <Switch
                          size="small"
                          checked={value}
                          onChange={onChange}
                          slotProps={{
                            input: {
                              "aria-label": `Punkt ${index + 1} wymagany`,
                            },
                          }}
                        />
                      )}
                    />
                  </TableCell>
                  <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                    <Tooltip title="Przesuń w górę">
                      <span>
                        <IconButton
                          size="small"
                          aria-label={`Przesuń punkt ${index + 1} w górę`}
                          disabled={index === 0}
                          onClick={() => swap(index, index - 1)}
                        >
                          <ArrowUpwardIcon fontSize="small" />
                        </IconButton>
                      </span>
                    </Tooltip>
                    <Tooltip title="Przesuń w dół">
                      <span>
                        <IconButton
                          size="small"
                          aria-label={`Przesuń punkt ${index + 1} w dół`}
                          disabled={index === fields.length - 1}
                          onClick={() => swap(index, index + 1)}
                        >
                          <ArrowDownwardIcon fontSize="small" />
                        </IconButton>
                      </span>
                    </Tooltip>
                    <Tooltip title="Usuń punkt">
                      <span>
                        <IconButton
                          size="small"
                          aria-label={`Usuń punkt ${index + 1}`}
                          color="error"
                          disabled={fields.length === 1}
                          onClick={() => remove(index)}
                        >
                          <DeleteOutlinedIcon fontSize="small" />
                        </IconButton>
                      </span>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </form>

      <DiscardChangesDialog
        open={closeGuard.isConfirmOpen}
        onDiscard={closeGuard.confirmDiscard}
        onCancel={closeGuard.cancelDiscard}
      />
    </>
  );
}
