import { Box } from "@mui/material";
import { alpha, keyframes, useTheme } from "@mui/material/styles";

const gridMove = keyframes`
  0% {
    transform: translate(0, 0);
  }
  100% {
    transform: translate(50px, 50px);
  }
`;

const scanMove = keyframes`
  0% {
    background-position: 0 0;
  }
  100% {
    background-position: 0 4px;
  }
`;

export default function BackgroundEffects() {
  const theme = useTheme();

  return (
    <Box
      aria-hidden
      sx={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: -1,
      }}
    >
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundImage: `linear-gradient(${alpha(
            theme.palette.primary.main,
            theme.palette.mode === "dark" ? 0.07 : 0.05
          )} 1px, transparent 1px), linear-gradient(90deg, ${alpha(
            theme.palette.primary.main,
            theme.palette.mode === "dark" ? 0.07 : 0.05
          )} 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
          animation: `${gridMove} 6s linear infinite`,
        }}
      />
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background: `repeating-linear-gradient(0deg, transparent, transparent 2px, ${alpha(
            theme.palette.primary.main,
            theme.palette.mode === "dark" ? 0.05 : 0.04
          )} 2px, ${alpha(theme.palette.primary.main, 0.02)} 4px)`,
          animation: `${scanMove} 0.12s linear infinite`,
        }}
      />
    </Box>
  );
}
