import { Box, LinearProgress, Typography } from "@mui/material";

type ChecklistProgressProps = {
  done: number;
  total: number;
};

export function ChecklistProgress({ done, total }: ChecklistProgressProps) {
  if (total === 0) return <>—</>;

  const percent = Math.round((done / total) * 100);
  const isComplete = done === total;

  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
      <LinearProgress
        variant="determinate"
        value={percent}
        color={isComplete ? "success" : "primary"}
        aria-label={`Checklista: ${done} z ${total}`}
        sx={{ width: 80, height: 6, borderRadius: 3 }}
      />
      <Typography variant="body2" color="text.secondary" sx={{ minWidth: 36 }}>
        {done}/{total}
      </Typography>
    </Box>
  );
}
