import { Button, type ButtonProps } from "@mui/material";
import { alpha } from "@mui/material/styles";

type RowActionColor =
  "primary" | "secondary" | "success" | "error" | "warning" | "info";

type RowActionButtonProps = Omit<
  ButtonProps,
  "variant" | "size" | "color" | "sx"
> & {
  color?: RowActionColor;
};

export function RowActionButton({
  color = "primary",
  ...rest
}: RowActionButtonProps) {
  return (
    <Button
      {...rest}
      size="small"
      color={color}
      sx={(theme) => ({
        px: 1.5,
        bgcolor: alpha(theme.palette[color].main, 0.08),
        "&:hover": {
          bgcolor: alpha(theme.palette[color].main, 0.16),
        },
      })}
    />
  );
}
