import { Outlet } from "react-router";
import { Box, Container, Typography } from "@mui/material";

export function PortalLayout() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "background.default",
        py: { xs: 2, sm: 4 },
      }}
    >
      <Container maxWidth="sm">
        <Outlet />

        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ display: "block", textAlign: "center", mt: 4 }}
        >
          Portal gościa · StayFlow
        </Typography>
      </Container>
    </Box>
  );
}
