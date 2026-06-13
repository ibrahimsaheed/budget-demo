import { Stack, Text, Title } from "@mantine/core";
import { PageLayout } from "../../components/ui/page-layout";
import { PageHeader } from "../../components/ui/page-header";
import { ContentCard } from "../../components/ui/content-card";
import { colors, typography } from "../../styles/design-tokens";
import { getProfile } from "../../services/storageService";

export const UserPage = () => {
  const profile = getProfile();

  if (!profile) {
    return (
      <PageLayout size="sm">
        <PageHeader
          title="Profile"
          subtitle="Your demo profile information"
        />
        <ContentCard variant="dark">
          <Text c="dimmed" size="sm">
            No profile saved yet.
          </Text>
        </ContentCard>
      </PageLayout>
    );
  }

  const fields = [
    { label: "First name", value: profile.firstName },
    { label: "Last name", value: profile.lastName },
    {
      label: "Username",
      value: `${profile.firstName}.${profile.lastName}`,
    },
  ];

  return (
    <PageLayout size="sm">
      <PageHeader
        title="Profile"
        subtitle="Your demo profile information"
      />
      <ContentCard variant="dark">
        <Stack gap="lg">
          {fields.map((field) => (
            <Stack key={field.label} gap={4}>
              <Text
                size="xs"
                tt="uppercase"
                fw={600}
                style={{
                  letterSpacing: "0.06em",
                  color: "rgba(255,255,255,0.55)",
                }}
              >
                {field.label}
              </Text>
              <Title
                order={3}
                style={{
                  color: colors.white,
                  letterSpacing: typography.headingLetterSpacing,
                  fontWeight: 700,
                }}
              >
                {field.value}
              </Title>
            </Stack>
          ))}
        </Stack>
      </ContentCard>
    </PageLayout>
  );
};
