import { useState, type ReactNode } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  Alert,
  Box,
  Button,
  Card,
  Checkbox,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  FormHelperText,
  Link,
  Stack,
  Typography,
  FormControl,
  FormLabel,
  Radio,
  RadioGroup,
} from "@mui/material";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import { FormTextField } from "../../../components/form/FormTextField";
import type { Guest } from "../../guests/types/guest";
import type { GuestPortalDocument, PaymentMethod } from "../types/guestPortal";
import {
  onlineCheckInSchema,
  type OnlineCheckInFormValues,
} from "../validation/onlineCheckInSchema";
import { formatPrice } from "../../../lib/money";

// Simple text badge, not the official BLIK logo.
function BlikBadge() {
  return (
    <Box
      sx={{
        px: 1,
        py: 0.25,
        borderRadius: 1,
        bgcolor: "common.black",
        color: "common.white",
        fontWeight: 800,
        fontSize: 14,
        letterSpacing: 1,
      }}
    >
      BLIK
    </Box>
  );
}

type PaymentOptionProps = {
  value: PaymentMethod;
  selected: boolean;
  logo: ReactNode;
  title: string;
  description: string;
};

function PaymentOption({
  value,
  selected,
  logo,
  title,
  description,
}: PaymentOptionProps) {
  return (
    <Box
      component="label"
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        p: 1.5,
        border: 1,
        borderColor: selected ? "primary.main" : "divider",
        borderRadius: 2,
        bgcolor: selected ? "action.selected" : "transparent",
        cursor: "pointer",
      }}
    >
      <Radio value={value} />
      <Box sx={{ width: 48, display: "flex", justifyContent: "center" }}>
        {logo}
      </Box>
      <Box>
        <Typography sx={{ fontWeight: 600 }}>{title}</Typography>
        <Typography variant="body2" color="text.secondary">
          {description}
        </Typography>
      </Box>
    </Box>
  );
}

type OnlineCheckInFormProps = {
  guest: Guest;
  terms: GuestPortalDocument;
  privacyPolicy: GuestPortalDocument | null;
  totalPrice: number;
  requiresPayment: boolean;
  isSubmitting: boolean;
  error: string | null;
  onSubmit: (values: OnlineCheckInFormValues) => void;
};

export function OnlineCheckInForm({
  guest,
  terms,
  privacyPolicy,
  totalPrice,
  requiresPayment,
  isSubmitting,
  error,
  onSubmit,
}: OnlineCheckInFormProps) {
  const [openDocument, setOpenDocument] = useState<"terms" | "privacy" | null>(
    null,
  );

  let shownDocument: GuestPortalDocument | null = null;
  if (openDocument === "terms") {
    shownDocument = terms;
  } else if (openDocument === "privacy") {
    shownDocument = privacyPolicy;
  }
  const { control, handleSubmit, setValue } = useForm<OnlineCheckInFormValues>({
    resolver: yupResolver(onlineCheckInSchema),
    context: { requiresPayment },
    defaultValues: {
      firstName: guest.firstName,
      lastName: guest.lastName,
      email: guest.email ?? "",
      phone: guest.phone ?? "",
      estimatedArrivalTime: "",
      guestNotes: "",
      acceptTerms: false,
      paymentMethod: "",
      blikCode: "",
    },
  });

  const paymentMethod = useWatch({ control, name: "paymentMethod" });

  const acceptFromDialog = () => {
    setValue("acceptTerms", true, { shouldValidate: true });
    setOpenDocument(null);
  };

  const price = formatPrice(totalPrice);

  let submitLabel = "Melduję się";
  if (isSubmitting) {
    submitLabel =
      paymentMethod === "blik" ? "Przetwarzanie płatności…" : "Meldowanie…";
  } else if (requiresPayment && paymentMethod === "blik") {
    submitLabel = `Melduję się i płacę ${price}`;
  } else if (requiresPayment && paymentMethod === "offline") {
    submitLabel = "Melduję się, płacę na miejscu";
  }

  return (
    <Card sx={{ p: 3 }}>
      <Typography variant="h6" component="h2">
        Zameldowanie online
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 2 }}>
        {requiresPayment
          ? "Sprawdź swoje dane, zaakceptuj regulamin i wybierz sposób płatności."
          : "Sprawdź swoje dane i zaakceptuj regulamin."}{" "}
        Kod do pokoju pokażemy tutaj, gdy pokój będzie gotowy.
      </Typography>

      <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <Stack spacing={2}>
          <FormTextField
            control={control}
            name="firstName"
            label="Imię"
            required
          />
          <FormTextField
            control={control}
            name="lastName"
            label="Nazwisko"
            required
          />
          <FormTextField
            control={control}
            name="email"
            label="E-mail"
            type="email"
          />
          <FormTextField
            control={control}
            name="phone"
            label="Telefon"
            type="tel"
          />
          <FormTextField
            control={control}
            name="estimatedArrivalTime"
            label="Przewidywana godzina przyjazdu"
            type="time"
            slotProps={{ inputLabel: { shrink: true } }}
          />
          <FormTextField
            control={control}
            name="guestNotes"
            label="Uwagi dla recepcji"
            multiline
            minRows={2}
          />
          {requiresPayment && (
            <Controller
              control={control}
              name="paymentMethod"
              render={({ field, fieldState }) => (
                <FormControl error={!!fieldState.error} fullWidth>
                  <Stack
                    direction="row"
                    sx={{
                      justifyContent: "space-between",
                      alignItems: "baseline",
                    }}
                  >
                    <FormLabel sx={{ fontWeight: 600 }}>Płatność</FormLabel>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      {price}
                    </Typography>
                  </Stack>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 1.5 }}
                  >
                    Wybierz metodę płatności
                  </Typography>
                  <RadioGroup
                    value={field.value}
                    onChange={(event) => field.onChange(event.target.value)}
                    sx={{ gap: 1.5 }}
                  >
                    <PaymentOption
                      value="blik"
                      selected={field.value === "blik"}
                      logo={<BlikBadge />}
                      title="BLIK"
                      description="Zapłać teraz kodem z aplikacji banku"
                    />
                    <PaymentOption
                      value="offline"
                      selected={field.value === "offline"}
                      logo={<StorefrontOutlinedIcon color="action" />}
                      title="Na miejscu"
                      description="Gotówką lub kartą w recepcji"
                    />
                  </RadioGroup>
                  {fieldState.error && (
                    <FormHelperText>{fieldState.error.message}</FormHelperText>
                  )}
                </FormControl>
              )}
            />
          )}
          {requiresPayment && paymentMethod === "blik" && (
            <FormTextField
              control={control}
              name="blikCode"
              label="Kod BLIK"
              helperText="Symulacja - wpisz dowolne 6 cyfr."
              slotProps={{
                htmlInput: {
                  inputMode: "numeric",
                  maxLength: 6,
                  style: {
                    textAlign: "center",
                    letterSpacing: 8,
                    fontFamily: "monospace",
                    fontSize: 22,
                  },
                },
              }}
            />
          )}
          <Controller
            control={control}
            name="acceptTerms"
            render={({ field, fieldState }) => (
              <Box>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={field.value}
                      onChange={(event) => field.onChange(event.target.checked)}
                    />
                  }
                  label={
                    <>
                      Akceptuję{" "}
                      <Link
                        component="button"
                        type="button"
                        onClick={(event) => {
                          event.preventDefault();
                          setOpenDocument("terms");
                        }}
                        sx={{ verticalAlign: "baseline" }}
                      >
                        regulamin
                      </Link>
                    </>
                  }
                />
                {fieldState.error && (
                  <FormHelperText error>
                    {fieldState.error.message}
                  </FormHelperText>
                )}
              </Box>
            )}
          />
          {privacyPolicy !== null && (
            <Typography variant="body2" color="text.secondary">
              Podane dane przetwarzamy zgodnie z{" "}
              <Link
                component="button"
                type="button"
                onClick={() => setOpenDocument("privacy")}
                sx={{ verticalAlign: "baseline" }}
              >
                polityką prywatności
              </Link>
              .
            </Typography>
          )}
          {error && <Alert severity="error">{error}</Alert>}

          <Button
            type="submit"
            variant="contained"
            size="large"
            disabled={isSubmitting}
          >
            {submitLabel}
          </Button>
        </Stack>
      </Box>

      <Dialog
        open={shownDocument !== null}
        onClose={() => setOpenDocument(null)}
        scroll="paper"
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>{shownDocument?.title}</DialogTitle>
        <DialogContent dividers sx={{ whiteSpace: "pre-line" }}>
          {shownDocument?.content}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDocument(null)}>Zamknij</Button>
          {openDocument === "terms" && (
            <Button variant="contained" onClick={acceptFromDialog}>
              Akceptuję regulamin
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </Card>
  );
}
