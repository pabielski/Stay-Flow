import type { ReactNode } from "react";
import { Stack, Typography } from "@mui/material";

type DetailRowProps = {
  label: string;
  children: ReactNode;
};

// One "label | value" line. The label has a fixed width, so values line up.
export function DetailRow({ label, children }: DetailRowProps) {
  return (
    <Stack direction="row" spacing={2}>
      <Typography variant="body2" color="text.secondary" sx={{ minWidth: 140 }}>
        {label}
      </Typography>
      <Typography
        variant="body2"
        component="div"
        sx={{ fontWeight: 500, whiteSpace: "pre-line" }}
      >
        {children}
      </Typography>
    </Stack>
  );
}
