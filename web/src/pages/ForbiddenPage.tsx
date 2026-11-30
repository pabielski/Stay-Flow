import { Link } from "react-router";
import { Box, Button, Typography } from "@mui/material";

export function ForbiddenPage() {
  return (
    <Box sx={{ textAlign: "center", mt: 8 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Brak dostępu
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Nie masz uprawnień do tej części systemu.
      </Typography>
      <Button variant="contained" component={Link} to="/">
        Wróć na pulpit
      </Button>
    </Box>
  );
}
