// src/theme.ts
import { createTheme } from "@mui/material/styles";
import type { PaletteMode } from "@mui/material";
import { deepPurple, grey } from "@mui/material/colors";

export const getDesignTokens = (mode: PaletteMode) => ({
  palette: {
    mode,
    primary: deepPurple,
    background: {
      default: mode === "light" ? grey[50] : "#0d1117",
      paper: mode === "light" ? "#fff" : "#161b22",
    },
    text: {
      primary: mode === "light" ? "#111" : "#e6edf3",
      secondary: mode === "light" ? "#555" : "#8b949e",
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", sans-serif',
    h6: { fontWeight: 700 },
    h4: { fontWeight: 800 },
  },
  shape: { borderRadius: 14 },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow:
            mode === "light"
              ? "0 4px 12px rgba(0,0,0,0.08)"
              : "0 4px 20px rgba(0,0,0,0.4)",
          transition: "transform 0.25s ease, box-shadow 0.25s ease",
          "&:hover": {
            transform: "translateY(-3px)",
            boxShadow:
              mode === "light"
                ? "0 8px 24px rgba(0,0,0,0.12)"
                : "0 8px 30px rgba(0,0,0,0.55)",
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: 10,
          fontWeight: 600,
        },
      },
    },
  },
});

export const getTheme = (mode: PaletteMode) => {
  return createTheme(getDesignTokens(mode));
};
