import { createTheme, MantineThemeOverride } from "@mantine/core";
import { colors, layout, typography } from "./design-tokens";

export const appTheme: MantineThemeOverride = createTheme({
  fontFamily: typography.fontFamily,
  headings: {
    fontFamily: typography.fontFamily,
    fontWeight: "700",
    sizes: {
      h1: {
        fontSize: typography.displaySize,
        fontWeight: "700",
        lineHeight: "1.08",
      },
      h2: {
        fontSize: "clamp(1.75rem, 3vw, 2.25rem)",
        fontWeight: "700",
        lineHeight: "1.12",
      },
      h3: {
        fontSize: "1.375rem",
        fontWeight: "700",
        lineHeight: "1.2",
      },
      h4: {
        fontSize: "1.125rem",
        fontWeight: "600",
        lineHeight: "1.3",
      },
    },
  },
  primaryColor: "dark",
  defaultRadius: "xl",
  radius: {
    xs: "0.375rem",
    sm: "0.5rem",
    md: "0.75rem",
    lg: "1rem",
    xl: layout.cardRadius,
  },
  spacing: {
    xs: "0.5rem",
    sm: "0.75rem",
    md: "1rem",
    lg: "1.5rem",
    xl: "2rem",
  },
  colors: {
    dark: [
      "#f5f5f5",
      "#e8e8e8",
      "#d4d4d4",
      "#a3a3a3",
      "#737373",
      "#525252",
      "#3d3532",
      "#2a2422",
      "#1a1716",
      colors.text,
    ],
  },
  white: colors.white,
  black: colors.text,
  components: {
    Container: {
      defaultProps: {
        sizes: {
          xl: layout.pageMaxWidth,
        },
      },
    },
    Title: {
      styles: {
        root: {
          color: colors.text,
          letterSpacing: typography.headingLetterSpacing,
        },
      },
    },
    Text: {
      styles: {
        root: {
          color: colors.text,
        },
      },
    },
    Button: {
      defaultProps: {
        radius: "xl",
      },
      styles: {
        root: {
          fontWeight: 600,
          letterSpacing: "-0.01em",
        },
      },
    },
    Input: {
      styles: {
        input: {
          backgroundColor: colors.white,
          borderColor: colors.border,
          color: colors.text,
          "&::placeholder": {
            color: colors.textMuted,
          },
          "&:focus": {
            borderColor: "rgba(10, 10, 10, 0.25)",
          },
        },
      },
    },
    TextInput: {
      defaultProps: {
        radius: "md",
      },
    },
    NumberInput: {
      defaultProps: {
        radius: "md",
      },
    },
    Select: {
      defaultProps: {
        radius: "md",
      },
    },
    Textarea: {
      defaultProps: {
        radius: "md",
      },
    },
    Table: {
      styles: {
        table: {
          borderCollapse: "separate",
          borderSpacing: 0,
        },
        th: {
          color: colors.textMuted,
          fontSize: typography.bodySmall,
          fontWeight: 600,
          letterSpacing: "0.04em",
          textTransform: "uppercase",
          borderBottom: `1px solid ${colors.border}`,
          padding: "0.875rem 1rem",
        },
        td: {
          color: colors.text,
          fontSize: "0.9375rem",
          borderBottom: `1px solid ${colors.border}`,
          padding: "1rem",
        },
      },
    },
    Modal: {
      styles: {
        content: {
          borderRadius: layout.cardRadius,
          border: `1px solid ${colors.border}`,
        },
        header: {
          padding: "1.5rem 1.5rem 0.75rem",
        },
        title: {
          fontWeight: 700,
          letterSpacing: typography.headingLetterSpacing,
          color: colors.text,
        },
      },
    },
    Alert: {
      defaultProps: {
        radius: "md",
      },
    },
    Loader: {
      defaultProps: {
        color: "dark",
      },
    },
    Menu: {
      styles: {
        dropdown: {
          borderRadius: "1rem",
          border: `1px solid ${colors.border}`,
          boxShadow: "0 12px 40px rgba(0, 0, 0, 0.08)",
        },
        item: {
          borderRadius: "0.625rem",
        },
      },
    },
    Avatar: {
      defaultProps: {
        radius: "xl",
        color: "dark",
      },
    },
  },
});
