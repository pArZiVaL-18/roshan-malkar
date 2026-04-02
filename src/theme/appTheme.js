import { alpha, createTheme } from "@mui/material/styles";

function getPalette(mode) {
  const isDark = mode === "dark";

  return {
    mode,
    primary: {
      main: "#01e1ff",
    },
    secondary: {
      main: "#0d8393",
    },
    background: {
      default: isDark ? "#121212" : "#f4fcff",
      paper: isDark ? "#1a1f2b" : "#ffffff",
    },
    text: {
      primary: isDark ? "#f5f7fa" : "#16212e",
      secondary: isDark ? "#b8c2d2" : "#3e4c5f",
    },
    divider: isDark ? "#2c3648" : "#d8e3ed",
  };
}

export function getPortfolioTheme(mode) {
  const isDark = mode === "dark";

  return createTheme({
    palette: getPalette(mode),
    typography: {
      fontFamily: "'Courier New', 'Consolas', monospace",
      h1: {
        fontSize: "clamp(2.2rem, 5vw, 3.6rem)",
        fontWeight: 700,
      },
      h2: {
        fontSize: "clamp(1.8rem, 3vw, 2.3rem)",
        fontWeight: 700,
      },
      h3: {
        fontSize: "1.4rem",
        fontWeight: 700,
      },
      button: {
        textTransform: "none",
        fontWeight: 700,
      },
    },
    shape: {
      borderRadius: 12,
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          html: {
            height: "100%",
            scrollBehavior: "smooth",
            overflow: "hidden",
          },
          body: {
            margin: 0,
            minHeight: "100vh",
            height: "100%",
            overflow: "hidden",
            backgroundColor: isDark ? "#121212" : "#f4fcff",
            backgroundImage: isDark
              ? "radial-gradient(circle at 20% 0%, rgba(1, 225, 255, 0.08), transparent 55%)"
              : "radial-gradient(circle at 20% 0%, rgba(13, 131, 147, 0.08), transparent 55%)",
          },
          "#root": {
            height: "100%",
          },
          "*": {
            boxSizing: "border-box",
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            border: "1px solid",
            borderColor: isDark ? "#2f394a" : "#d8e3ed",
            backgroundImage: "none",
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 10,
          },
        },
      },
      MuiTooltip: {
        styleOverrides: {
          tooltip: {
            fontSize: "0.78rem",
            fontWeight: 700,
            border: "1px solid",
            borderColor: isDark ? "#2f394a" : "#d8e3ed",
            backgroundColor: isDark ? "#1f2735" : "#ffffff",
            color: isDark ? "#eaf2ff" : "#101a26",
            boxShadow: `0 8px 16px ${alpha("#000", 0.2)}`,
          },
        },
      },
    },
  });
}
