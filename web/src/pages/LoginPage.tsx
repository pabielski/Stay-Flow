import { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  Alert,
  Box,
  Button,
  IconButton,
  InputAdornment,
  Stack,
  Typography,
} from "@mui/material";
import ApartmentIcon from "@mui/icons-material/Apartment";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { FormTextField } from "../components/form/FormTextField";
import { AuthLayout } from "../layouts/AuthLayout";
import { useAuth } from "../features/auth/hooks/useAuth";
import {
  loginSchema,
  type LoginFormValues,
} from "../features/auth/validation/loginSchema";

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [showPassword, setShowPassword] = useState(false);

  const { control, handleSubmit } = useForm<LoginFormValues>({
    resolver: yupResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const loginMutation = useMutation({ mutationFn: login });

  const onSubmit = (values: LoginFormValues) => {
    loginMutation.mutate(values, {
      onSuccess: () => {
        const from = (location.state as { from?: string } | null)?.from ?? "/";
        navigate(from, { replace: true });
      },
    });
  };

  return (
    <AuthLayout>
      <Stack direction="row" spacing={1.5} sx={{ alignItems: "center", mb: 5 }}>
        <Box
          sx={{
            width: 40,
            height: 40,
            borderRadius: 2,
            display: "grid",
            placeItems: "center",
            bgcolor: "primary.main",
            color: "primary.contrastText",
          }}
        >
          <ApartmentIcon />
        </Box>
        <Typography
          variant="h6"
          sx={{ fontWeight: 700, color: "primary.main" }}
        >
          StayFlow
        </Typography>
      </Stack>

      <Typography variant="h4" component="h1" sx={{ fontWeight: 700 }}>
        Zaloguj się
      </Typography>
      <Typography
        variant="body2"
        sx={{ color: "text.secondary", mt: 1, mb: 4 }}
      >
        Podaj dane swojego konta pracownika.
      </Typography>

      <Stack
        component="form"
        spacing={2.5}
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        {loginMutation.error && (
          <Alert severity="error">{loginMutation.error.message}</Alert>
        )}

        <FormTextField
          name="email"
          control={control}
          label="E-mail"
          type="email"
          autoComplete="email"
          autoFocus
        />

        <FormTextField
          name="password"
          control={control}
          label="Hasło"
          type={showPassword ? "text" : "password"}
          autoComplete="current-password"
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label={showPassword ? "Ukryj hasło" : "Pokaż hasło"}
                    onClick={() => setShowPassword((visible) => !visible)}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />

        <Button
          type="submit"
          variant="contained"
          size="large"
          loading={loginMutation.isPending}
        >
          Zaloguj się
        </Button>
      </Stack>
    </AuthLayout>
  );
}
