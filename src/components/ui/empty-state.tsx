import { ReactNode } from "react";
import { Stack, Text, Title } from "@mantine/core";
import { colors, typography } from "../../styles/design-tokens";

type EmptyStateProps = {
  title: string;
  message: string;
  children?: ReactNode;
};

export const EmptyState = ({ title, message, children }: EmptyStateProps) => (
  <Stack align="center" gap="sm" py="xl" px="md">
    <Title
      order={4}
      style={{
        letterSpacing: typography.headingLetterSpacing,
        color: colors.text,
      }}
    >
      {title}
    </Title>
    <Text size="sm" c="dimmed" ta="center" maw={360}>
      {message}
    </Text>
    {children}
  </Stack>
);
