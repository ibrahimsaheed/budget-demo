import { Button, Flex } from "@mantine/core";
import { colors } from "../../styles/design-tokens";

type FormActionsProps = {
  submitLabel?: string;
  onCancel: () => void;
  loading?: boolean;
  onDark?: boolean;
};

export const FormActions = ({
  submitLabel = "Save",
  onCancel,
  loading = false,
  onDark = false,
}: FormActionsProps) => (
  <Flex gap="sm" mt="md" wrap="wrap">
    <Button
      type="submit"
      loading={loading}
      styles={{
        root: onDark
          ? {
              backgroundColor: colors.white,
              color: colors.text,
              "&:hover": {
                backgroundColor: "rgba(255,255,255,0.92)",
              },
            }
          : {
              backgroundColor: colors.text,
              color: colors.white,
              "&:hover": {
                backgroundColor: colors.cardDark,
              },
            },
      }}
    >
      {submitLabel}
    </Button>
    <Button
      type="button"
      variant="outline"
      onClick={onCancel}
      styles={{
        root: onDark
          ? {
              borderColor: "rgba(255,255,255,0.25)",
              color: colors.white,
              "&:hover": {
                backgroundColor: "rgba(255,255,255,0.08)",
              },
            }
          : {
              borderColor: colors.border,
              color: colors.text,
              "&:hover": {
                backgroundColor: colors.cardLight,
              },
            },
      }}
    >
      Cancel
    </Button>
  </Flex>
);

type PrimaryButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  leftSection?: React.ReactNode;
};

export const PrimaryButton = ({
  children,
  onClick,
  leftSection,
}: PrimaryButtonProps) => (
  <Button
    onClick={onClick}
    leftSection={leftSection}
    styles={{
      root: {
        backgroundColor: colors.text,
        color: colors.white,
        "&:hover": {
          backgroundColor: colors.cardDark,
        },
      },
    }}
  >
    {children}
  </Button>
);
