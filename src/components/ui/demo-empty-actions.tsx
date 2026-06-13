import { Button, Group } from "@mantine/core";
import { useNavigate } from "react-router-dom";
import { showNotification } from "@mantine/notifications";
import { routes } from "../../routes";
import { useDemoData } from "../../hooks/useDemoData";
import { PrimaryButton } from "./form-actions";
import { colors, layout } from "../../styles/design-tokens";

type DemoEmptyActionsProps = {
  onSampleLoaded?: () => void;
};

export function DemoEmptyActions({
  onSampleLoaded,
}: DemoEmptyActionsProps) {
  const navigate = useNavigate();
  const { loadSampleData } = useDemoData();

  const handleLoadSampleData = (): void => {
    const result = loadSampleData();

    if (result.seeded) {
      showNotification({
        message: "Sample data loaded",
        color: "green",
      });
      onSampleLoaded?.();
      return;
    }

    showNotification({
      message: "Sample data could not be loaded. Clear existing data first.",
      color: "yellow",
    });
  };

  return (
    <Group gap="sm" mt="md">
      <PrimaryButton onClick={() => navigate(routes.budgetCreate)}>
        Create a budget
      </PrimaryButton>
      <Button
        variant="light"
        onClick={handleLoadSampleData}
        styles={{
          root: {
            backgroundColor: colors.cardLight,
            color: colors.text,
            borderRadius: layout.cardRadius,
            fontWeight: 600,
            "&:hover": {
              backgroundColor: colors.cardDark,
              color: colors.white,
            },
          },
        }}
      >
        Load sample data
      </Button>
    </Group>
  );
}
