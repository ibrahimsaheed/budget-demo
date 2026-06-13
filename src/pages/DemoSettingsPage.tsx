import { ReactElement, useEffect, useState } from "react";
import { Button, Stack, Text, Title } from "@mantine/core";
import { showNotification } from "@mantine/notifications";
import {
  getBudgets,
  getProfile,
  getTransactions,
  resetDemo,
  type DemoProfile,
} from "../services/storageService";
import { routes } from "../routes";
import { ContentCard } from "../components/ui/content-card";
import { PageHeader } from "../components/ui/page-header";
import { PageLayout } from "../components/ui/page-layout";
import { colors, layout, typography } from "../styles/design-tokens";
import { APP_NAME } from "../constants/app";
import { useDemoData } from "../hooks/useDemoData";

export function DemoSettingsPage(): ReactElement {
  const [profile, setProfile] = useState<DemoProfile | null>(() => getProfile());
  const { loadSampleData } = useDemoData();

  useEffect(() => {
    setProfile(getProfile());
  }, []);

  const handleExport = (): void => {
    const payload = {
      profile: getProfile(),
      budgets: getBudgets(),
      transactions: getTransactions(),
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${APP_NAME.toLowerCase()}-demo-data.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleLoadSampleData = (): void => {
    const result = loadSampleData();

    if (result.seeded) {
      showNotification({
        message: "Sample data loaded",
        color: "green",
      });
      return;
    }

    showNotification({
      message: "Sample data already exists or could not be loaded.",
      color: "yellow",
    });
  };

  const handleReset = (): void => {
    const confirmed = window.confirm(
      "Reset the demo? This clears your name, budgets, and transactions from this browser."
    );
    if (!confirmed) {
      return;
    }

    resetDemo();
    window.location.assign(routes.home);
  };

  return (
    <PageLayout size="sm">
      <PageHeader
        title="Demo settings"
        subtitle="Manage your local demo data"
      />

      <ContentCard>
        <Stack gap="lg">
          <Stack gap="xs">
            <Title
              order={4}
              style={{
                letterSpacing: typography.headingLetterSpacing,
                color: colors.text,
              }}
            >
              Saved profile
            </Title>
            {profile ? (
              <Text size="sm">
                {profile.firstName} {profile.lastName}
              </Text>
            ) : (
              <Text size="sm" c="dimmed">
                No profile saved yet.
              </Text>
            )}
          </Stack>

          <Stack gap="sm">
            <Button
              variant="light"
              fullWidth
              onClick={handleLoadSampleData}
              styles={{
                root: {
                  backgroundColor: colors.cardLight,
                  color: colors.text,
                  borderRadius: layout.cardRadius,
                  fontWeight: 600,
                  minHeight: 44,
                  "&:hover": {
                    backgroundColor: colors.cardDark,
                    color: colors.white,
                  },
                },
              }}
            >
              Load sample data
            </Button>

            <Button
              variant="light"
              fullWidth
              onClick={handleExport}
              styles={{
                root: {
                  backgroundColor: colors.cardLight,
                  color: colors.text,
                  borderRadius: layout.cardRadius,
                  fontWeight: 600,
                  minHeight: 44,
                  "&:hover": {
                    backgroundColor: colors.cardDark,
                    color: colors.white,
                  },
                },
              }}
            >
              Export data as JSON
            </Button>

            <Button
              color="red"
              variant="light"
              fullWidth
              onClick={handleReset}
              styles={{
                root: {
                  borderRadius: layout.cardRadius,
                  fontWeight: 600,
                  minHeight: 44,
                },
              }}
            >
              Reset demo
            </Button>
          </Stack>

          <Text size="xs" c="dimmed">
            Demo mode — data is saved in this browser only.
          </Text>
        </Stack>
      </ContentCard>
    </PageLayout>
  );
}
