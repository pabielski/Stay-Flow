import { Box, alpha, useTheme, type SxProps, type Theme } from "@mui/material";

type HotelIllustrationProps = {
  sx?: SxProps<Theme>;
};

const WINDOW_LIT = "#f6d58e";

const mainWindows = [110, 140, 170, 200].flatMap((y, row) =>
  [136, 170, 208, 242].map((x, col) => ({ x, y, lit: (row + col) % 3 === 0 })),
);

const wingWindows = [180, 210, 240].flatMap((y, row) =>
  [0, 1].map((col) => ({ dx: col * 20, y, lit: (row + col) % 2 === 1 })),
);

export function HotelIllustration({ sx }: HotelIllustrationProps) {
  const theme = useTheme();
  const primary = theme.palette.primary.main;
  const primaryDark = theme.palette.primary.dark;
  const secondary = theme.palette.secondary.main;
  const wing = alpha(primary, 0.75);
  const windowOff = alpha("#ffffff", 0.22);

  return (
    <Box
      component="svg"
      viewBox="0 0 400 320"
      role="img"
      aria-label="Ilustracja hotelu"
      sx={{ width: "100%", height: "auto", ...sx }}
    >
      <circle cx="200" cy="175" r="145" fill={alpha(primary, 0.06)} />
      <circle cx="312" cy="78" r="24" fill="#f2c36b" />
      <ellipse cx="96" cy="86" rx="30" ry="11" fill="#ffffff" />
      <ellipse cx="118" cy="78" rx="20" ry="10" fill="#ffffff" />

      <rect
        x="40"
        y="272"
        width="320"
        height="6"
        rx="3"
        fill={alpha(primary, 0.15)}
      />

      <rect x="72" y="166" width="48" height="106" rx="4" fill={wing} />
      <rect x="280" y="166" width="48" height="106" rx="4" fill={wing} />
      {wingWindows.map(({ dx, y, lit }) => (
        <g key={`wing-${dx}-${y}`}>
          <rect
            x={82 + dx}
            y={y}
            width="12"
            height="14"
            rx="2"
            fill={lit ? WINDOW_LIT : windowOff}
          />
          <rect
            x={290 + dx}
            y={y}
            width="12"
            height="14"
            rx="2"
            fill={lit ? windowOff : WINDOW_LIT}
          />
        </g>
      ))}

      <rect x="120" y="92" width="160" height="180" rx="6" fill={primary} />
      <rect x="112" y="82" width="176" height="16" rx="4" fill={primaryDark} />
      <rect x="164" y="56" width="72" height="26" rx="5" fill={secondary} />
      <text
        x="200"
        y="74"
        textAnchor="middle"
        fontSize="13"
        fontWeight="700"
        letterSpacing="2"
        fill="#ffffff"
        fontFamily="inherit"
      >
        HOTEL
      </text>

      {mainWindows.map(({ x, y, lit }) => (
        <rect
          key={`main-${x}-${y}`}
          x={x}
          y={y}
          width="22"
          height="18"
          rx="2"
          fill={lit ? WINDOW_LIT : windowOff}
        />
      ))}

      <rect x="180" y="230" width="40" height="42" rx="3" fill={secondary} />
      <rect
        x="199"
        y="234"
        width="2"
        height="38"
        fill={alpha("#ffffff", 0.35)}
      />
      <rect x="172" y="226" width="56" height="6" rx="3" fill={primaryDark} />

      <rect x="56" y="246" width="4" height="26" fill={alpha(secondary, 0.8)} />
      <circle cx="58" cy="238" r="18" fill={secondary} />
      <rect
        x="342"
        y="250"
        width="4"
        height="22"
        fill={alpha(secondary, 0.8)}
      />
      <circle cx="344" cy="243" r="15" fill={secondary} />
    </Box>
  );
}
