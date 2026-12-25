export const theme = {
  colors: {
    void: "#07090e",
    surface: "#111521",
    ink: "#07090e",
    paper: "#07090e",
    foreground: "#f4f2ec",
    mist: "#10192e",
    accent: "#d7ff3a", // signal lime — performance/growth signal
    accentSoft: "#e6ff7a",
    accentAlt: "#6c8cff",
    accentWarm: "#ff7a66",
    googleBlue: "#4285f4",
    googleRed: "#ea4335",
    googleYellow: "#f2a900",
    googleGreen: "#34a853",
    muted: "rgba(244,242,236,0.64)",
    line: "rgba(244,242,236,0.14)",
    lineLight: "rgba(244,242,236,0.24)",
  },
  fonts: {
    display: "var(--font-display)",
    body: "var(--font-body)",
    serif: "var(--font-serif)",
  },
  radius: {
    sm: "8px",
    md: "16px",
    lg: "28px",
    pill: "999px",
  },
  layout: {
    maxWidth: "1440px",
    sectionY: "clamp(76px, 10vw, 164px)",
  },
  motion: {
    ease: "cubic-bezier(0.22, 1, 0.36, 1)",
    easeOut: "power3.out",
    duration: 0.9,
  },
} as const;

export type Theme = typeof theme;
