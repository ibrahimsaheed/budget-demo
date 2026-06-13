import { Stack, Text } from "@mantine/core";
import { createStyles } from "@mantine/emotion";
import { colors, typography } from "../../styles/design-tokens";
import { ContentCard } from "./content-card";

type StatCardProps = {
  label: string;
  value: string;
  variant?: "light" | "dark";
};

export const StatCard = ({ label, value, variant = "light" }: StatCardProps) => {
  const { classes } = useStyles({ variant });

  return (
    <ContentCard variant={variant} className={classes.stat}>
      <Stack gap={8}>
        <Text
          className={classes.value}
          c={variant === "dark" ? "white" : undefined}
        >
          {value}
        </Text>
        <Text
          className={classes.label}
          c={variant === "dark" ? "white" : undefined}
        >
          {label}
        </Text>
      </Stack>
    </ContentCard>
  );
};

const useStyles = createStyles((_, { variant }: { variant: "light" | "dark" }) => ({
  stat: {
    flex: 1,
    minWidth: 0,
    width: "100%",
  },
  value: {
    fontSize: typography.statSize,
    fontWeight: 700,
    letterSpacing: typography.headingLetterSpacing,
    lineHeight: 1.1,
    color: variant === "dark" ? colors.white : colors.text,
  },
  label: {
    fontSize: typography.bodySmall,
    color: variant === "dark" ? colors.white : colors.textMuted,
    lineHeight: 1.4,
  },
}));
