// src/theme/gundamTheme.js
import { createTheme } from "arwes";

/**
 * Carefully picked hex values for a HUD/TCG feel.
 * You can tweak these and rebuild live.
 */
export const palettes = {
  // RX-78-2 (Federation Blue / Safety Yellow / Hero Red)
  efsf: {
    name: "Earth Federation",
    primary: "#1F3A93", // Federation blue
    primaryLight: "#3E5CC3",
    primaryDark: "#13255E",

    secondary: "#FBC02D", // Gundam yellow
    secondaryLight: "#FFD54F",
    secondaryDark: "#C49000",

    accent: "#D32F2F", // Hero red
    accentLight: "#EF5350",
    accentDark: "#9A0007",

    hud: "#00F5FF", // UI cyan glow
    bg: "#0a0f1c", // Deep space blue
    bg2: "#101726",
    text: "#E6F7FF",
    textDim: "#9EB6C7",
  },

  // Zeon (Military Green / Brass / Mono-eye Magenta)
  zeon: {
    name: "Principality of Zeon",
    primary: "#3A5F0B", // Olive green
    primaryLight: "#547F18",
    primaryDark: "#223905",

    secondary: "#C9A227", // Brass
    secondaryLight: "#E8C44A",
    secondaryDark: "#8D741A",

    accent: "#FF2E63", // Mono-eye magenta
    accentLight: "#FF5C86",
    accentDark: "#B1003A",

    hud: "#7CFFDA", // Minty HUD
    bg: "#0a0f14",
    bg2: "#0f161b",
    text: "#E6FFF6",
    textDim: "#A2D0C1",
  },

  // Char’s Custom (Crimson / Gold / Char Pink)
  char: {
    name: "Char’s Custom",
    primary: "#B71C1C", // Crimson
    primaryLight: "#E53935",
    primaryDark: "#7F0000",

    secondary: "#C9A227", // Gold
    secondaryLight: "#E8C44A",
    secondaryDark: "#8D741A",

    accent: "#FF4F81", // Char pink-ish
    accentLight: "#FF7AA2",
    accentDark: "#C51C4F",

    hud: "#9AE6FF", // Ice blue HUD
    bg: "#120B12",
    bg2: "#1A111A",
    text: "#FFEFF2",
    textDim: "#E0B9C5",
  },
};

export const makeGundamTheme = (faction = "efsf") => {
  const p = palettes[faction] || palettes.efsf;

  return createTheme({
    color: {
      primary: { main: p.primary, light: p.primaryLight, dark: p.primaryDark },
      secondary: {
        main: p.secondary,
        light: p.secondaryLight,
        dark: p.secondaryDark,
      },
      accent: { main: p.accent, light: p.accentLight, dark: p.accentDark },

      success: { main: "#43A047" },
      warning: { main: "#FFA000" },
      error: { main: "#E53935" },

      background: { main: p.bg, light: p.bg2 },

      text: {
        main: p.text,
        dark: p.textDim,
        light: "#FFFFFF",
      },

      info: { main: p.hud },
    },

    space: { unit: 8 },

    shadow: {
      umbrella: `0 0 12px ${p.hud}40, 0 0 24px ${p.hud}26`,
      color: p.hud,
    },
  });
};

export const gundamTheme = makeGundamTheme("efsf");
