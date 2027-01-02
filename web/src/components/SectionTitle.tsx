import type { ReactNode } from "react";
import { Box, Stack, Typography } from "@mui/material";

type SectionTitleProps = {
  icon: ReactNode;
  title: string;
  action?: ReactNode;
};

export function SectionTitle({ icon, title, action }: SectionTitleProps) {
  return (
    <Stack
      direction="row"
      spacing={1.5}
      sx={{
        alignItems: "center",
        px: 2.5,
        py: 1.5,
        borderBottom: 1,
        borderColor: "divider",
      }}
    >
      <Box sx={{ display: "flex", color: "primary.main" }}>{icon}</Box>
      <Typography
        variant="subtitle2"
        component="h2"
        sx={{ fontWeight: 600, flex: 1 }}
      >
        {title}
      </Typography>
      {action}
    </Stack>
  );
}
