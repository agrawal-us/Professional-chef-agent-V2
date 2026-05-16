export const Colors = {
  primary: "#FF6A00",
  secondary: "#1F7A3D",
  accent: "#FFC107",
  dark: "#111827",
  surface: "#1A1A1A",
  background: "#0F1115",
  muted: "#6B7280",
  light: "#F5F5F5",

  // Semantic aliases
  text: "#F5F5F5",
  textMuted: "#6B7280",
  textInverse: "#111827",
  border: "#2A2A2A",
  borderFocus: "#FF6A00",

  // Status colors
  success: "#22C55E",
  warning: "#F59E0B",
  error: "#EF4444",
  info: "#3B82F6",
} as const;

export const Typography = {
  fontFamily: {
    heading: "PlayfairDisplay-Bold",
    headingRegular: "PlayfairDisplay-Regular",
    body: "Inter-Regular",
    bodyMedium: "Inter-Medium",
    bodyBold: "Inter-Bold",
  },
  fontSize: {
    caption: 12,
    small: 13,
    bodyMedium: 14,
    body: 16,
    bodyLarge: 18,
    h4: 20,
    h3: 24,
    h2: 28,
    h1: 32,
  },
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 24,
  xl: 32,
  "2xl": 40,
  "3xl": 48,
  "4xl": 64,
} as const;

export const Radius = {
  sm: 6,
  md: 10,
  lg: 14,
  xl: 20,
  full: 9999,
} as const;

export const Shadow = {
  sm: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 5,
  },
  lg: {
    shadowColor: "#FF6A00",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
} as const;

export const Duration = {
  fast: 150,
  normal: 250,
  slow: 400,
} as const;
