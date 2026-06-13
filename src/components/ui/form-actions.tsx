import { Button, Flex } from "@mantine/core";
import { colors } from "../../styles/design-tokens";

const touchTargetStyles = {
  root: {
    minHeight: 44,
  },
};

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
  <Flex gap="sm" mt="md" direction={{ base: "column", sm: "row" }} wrap="wrap">
    <Button
      type="submit"
      loading={loading}
      w={{ base: "100%", sm: "auto" }}
      styles={{
        root: onDark
          ? {
              ...touchTargetStyles.root,
              backgroundColor: colors.white,
              color: colors.text,
              "&:hover": {
                backgroundColor: "rgba(255,255,255,0.92)",
              },
            }
          : {
              ...touchTargetStyles.root,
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
      w={{ base: "100%", sm: "auto" }}
      styles={{
        root: onDark
          ? {
              ...touchTargetStyles.root,
              borderColor: "rgba(255,255,255,0.25)",
              color: colors.white,
              "&:hover": {
                backgroundColor: "rgba(255,255,255,0.08)",
              },
            }
          : {
              ...touchTargetStyles.root,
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
    w={{ base: "100%", sm: "auto" }}
    styles={{
      root: {
        ...touchTargetStyles.root,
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
