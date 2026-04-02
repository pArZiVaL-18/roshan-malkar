import { CssBaseline, ThemeProvider, useMediaQuery } from "@mui/material";
import { useEffect, useMemo, useState } from "react";
import HomePage from "./pages/HomePage";
import { getPortfolioTheme } from "./theme/appTheme";

const STORAGE_KEY = "portfolio-color-mode";

function getInitialMode() {
  const savedMode = window.localStorage.getItem(STORAGE_KEY);
  if (savedMode === "light" || savedMode === "dark") {
    return savedMode;
  }

  if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    return "dark";
  }

  return "light";
}

export default function App() {
  const prefersDarkMode = useMediaQuery("(prefers-color-scheme: dark)");
  const [mode, setMode] = useState(getInitialMode);

  useEffect(() => {
    if (!window.localStorage.getItem(STORAGE_KEY)) {
      setMode(prefersDarkMode ? "dark" : "light");
    }
  }, [prefersDarkMode]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, mode);
  }, [mode]);

  const theme = useMemo(() => getPortfolioTheme(mode), [mode]);

  const handleToggleMode = () => {
    setMode((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <HomePage mode={mode} onToggleMode={handleToggleMode} />
    </ThemeProvider>
  );
}
