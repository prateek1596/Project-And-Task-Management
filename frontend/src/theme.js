import { createTheme } from "@mui/material/styles";

export const getDesignTokens = (mode) => ({
  palette: {
    mode,
    ...(mode === "light"
      ? { primary: { main: "#1976d2" }, background: { default: "#f5f5f5" } }
      : { primary: { main: "#90caf9" }, background: { default: "#121212" } }),
  },
  shape: { borderRadius: 12 },
});

export const themeConfig = (mode) => createTheme(getDesignTokens(mode));
