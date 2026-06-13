export const colors = {
  white: "#ffffff",
  text: "#0a0a0a",
  textMuted: "rgba(10, 10, 10, 0.55)",
  cardDark: "#3d3532",
  cardLight: "#f7f6f5",
  border: "rgba(0, 0, 0, 0.08)",
  borderDark: "rgba(255, 255, 255, 0.12)",
} as const;

export const layout = {
  pageMaxWidth: 1200,
  pagePaddingX: "clamp(1.25rem, 4vw, 2.5rem)",
  pagePaddingY: "clamp(2rem, 5vw, 3.5rem)",
  cardRadius: "1.5rem",
  cardPadding: "clamp(1.5rem, 3vw, 2rem)",
  sectionGap: "clamp(1.5rem, 3vw, 2.5rem)",
} as const;

export const typography = {
  fontFamily: '"Inter", "DM Sans", system-ui, -apple-system, sans-serif',
  headingLetterSpacing: "-0.03em",
  displaySize: "clamp(2rem, 4vw, 2.75rem)",
  statSize: "clamp(1.75rem, 3vw, 2.25rem)",
  bodySmall: "0.8125rem",
} as const;
