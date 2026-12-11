import { useState } from "react";
import { Autocomplete, Button, Stack, TextField } from "@mui/material";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import { useGuests } from "../../guests/hooks/useGuests";
import type { Guest } from "../../guests/types/guest";
import { useDebouncedValue } from "../../../hooks/useDebouncedValue";

type GuestPickerProps = {
  hotelId: number;
  value: Guest | null;
  onChange: (guest: Guest | null) => void;
  error: string | null;
  onAddNew: () => void;
  disabled?: boolean;
};

function formatGuest(guest: Guest): string {
  const name = `${guest.lastName} ${guest.firstName}`;
  if (guest.email) {
    return `${name} (${guest.email})`;
  }
  return name;
}

export function GuestPicker({
  hotelId,
  value,
  onChange,
  error,
  onAddNew,
  disabled,
}: GuestPickerProps) {
  const [inputValue, setInputValue] = useState("");
  const debouncedInputValue = useDebouncedValue(inputValue, 300);

  const search = value !== null ? "" : debouncedInputValue;

  const guestsQuery = useGuests(hotelId, search);

  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: "flex-start" }}>
      <Autocomplete
        disabled={disabled}
        sx={{ flexGrow: 1 }}
        options={guestsQuery.data ?? []}
        value={value}
        onChange={(_event, newValue) => onChange(newValue)}
        inputValue={inputValue}
        onInputChange={(_event, newInputValue) => setInputValue(newInputValue)}
        getOptionLabel={formatGuest}
        isOptionEqualToValue={(option, selected) => option.id === selected.id}
        // The backend already filtered by the search text; do not filter again here.
        filterOptions={(options) => options}
        loading={guestsQuery.isFetching}
        loadingText="Wyszukiwanie…"
        noOptionsText="Nie znaleziono gościa. Dodaj nowego."
        renderInput={(params) => (
          <TextField
            {...params}
            label="Gość"
            required
            error={error !== null}
            helperText={error ?? "Wpisz nazwisko, imię lub e-mail."}
          />
        )}
      />
      {!disabled && (
        <Button startIcon={<PersonAddIcon />} onClick={onAddNew} sx={{ mt: 1 }}>
          Nowy gość
        </Button>
      )}
    </Stack>
  );
}
