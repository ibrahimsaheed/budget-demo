import { Flex, Stack, Text, Title } from "@mantine/core";
import { createStyles } from "@mantine/emotion";
import { colors, typography } from "../../styles/design-tokens";

type PageHeaderProps = {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
};

export const PageHeader = ({ title, subtitle, action }: PageHeaderProps) => {
  const { classes } = useStyles();

  return (
    <Flex
      justify="space-between"
      align={{ base: "flex-start", sm: "center" }}
      direction={{ base: "column", sm: "row" }}
      gap="lg"
      className={classes.root}
    >
      <Stack gap={6}>
        <Title order={1} className={classes.title}>
          {title}
        </Title>
        {subtitle && (
          <Text className={classes.subtitle}>{subtitle}</Text>
        )}
      </Stack>
      {action && <div className={classes.action}>{action}</div>}
    </Flex>
  );
};

const useStyles = createStyles(() => ({
  root: {
    width: "100%",
  },
  title: {
    fontSize: typography.displaySize,
    fontWeight: 700,
    letterSpacing: typography.headingLetterSpacing,
    color: colors.text,
    lineHeight: 1.08,
  },
  subtitle: {
    fontSize: typography.bodySmall,
    color: colors.textMuted,
    maxWidth: "42rem",
    lineHeight: 1.5,
  },
  action: {
    flexShrink: 0,
    width: "100%",
    [`@media (min-width: 36em)`]: {
      width: "auto",
    },
  },
}));
