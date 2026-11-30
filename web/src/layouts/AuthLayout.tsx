import type { ReactNode } from "react";
import { Box, Typography } from "@mui/material";
import { HotelIllustration } from "../components/illustrations/HotelIllustration";

type AuthLayoutProps = {
  children: ReactNode;
};

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <Box
      component="main"
      sx={{
        minHeight: "100vh",
        display: "flex",
        bgcolor: "background.paper",
      }}
    >
      <Box
        sx={{
          display: { xs: "none", md: "flex" },
          flex: 1,
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 3,
          p: 6,
        }}
      >
        <Typography
          variant="h3"
          component="p"
          sx={{
            maxWidth: 480,
            textAlign: "center",
            fontWeight: 700,
            color: "primary.main",
          }}
        >
          Witaj w StayFlow
        </Typography>
        <Typography
          sx={{ maxWidth: 420, textAlign: "center", color: "text.secondary" }}
        >
          Pobyty, pokoje, sprzątanie i usterki w jednym miejscu.
        </Typography>
        <HotelIllustration sx={{ maxWidth: { md: 400, lg: 460 }, mt: 3 }} />
      </Box>

      <Box
        sx={{
          width: "100%",
          maxWidth: { md: 480 },
          mx: "auto",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          px: { xs: 2, sm: 4, md: 8 },
          py: { xs: 8, md: 0 },
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
