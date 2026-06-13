import { FormEvent, ReactNode, useEffect, useState } from "react";
import {
  Box,
  Button,
  Group,
  Modal,
  Stack,
  Text,
  TextInput,
} from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { useAuth } from "../authentication/use-auth";
import {
  DEMO_STORAGE_RESET_EVENT,
  getProfile,
  saveProfile,
  type DemoProfile,
} from "../services/storageService";
import { colors, layout, typography } from "../styles/design-tokens";
import { APP_NAME } from "../constants/app";

type DemoModeWrapperProps = {
  children: ReactNode;
};

export function DemoModeWrapper({
  children,
}: DemoModeWrapperProps): ReactNode {
  const { refetchUser } = useAuth();
  const [profile, setProfile] = useState<DemoProfile | null>(null);
  const [ready, setReady] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [error, setError] = useState("");
  const isMobile = useMediaQuery("(max-width: 48em)");

  useEffect(() => {
    const syncProfile = (): void => {
      setProfile(getProfile());
      setFirstName("");
      setLastName("");
      setError("");
    };

    syncProfile();
    setReady(true);

    window.addEventListener(DEMO_STORAGE_RESET_EVENT, syncProfile);
    return () => {
      window.removeEventListener(DEMO_STORAGE_RESET_EVENT, syncProfile);
    };
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();

    const trimmedFirst = firstName.trim();
    const trimmedLast = lastName.trim();

    if (!trimmedFirst || !trimmedLast) {
      setError("Please enter both your first and last name.");
      return;
    }

    const saved = saveProfile(trimmedFirst, trimmedLast);
    setProfile(saved);
    refetchUser();
    setError("");
  };

  if (!ready) {
    return null;
  }

  const hasProfile = Boolean(profile?.firstName && profile?.lastName);

  return (
    <Box
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {hasProfile ? (
        <Box style={{ flex: 1, paddingBottom: "3rem" }}>{children}</Box>
      ) : null}

      {hasProfile ? (
        <Box
          component="footer"
          style={{
            position: "fixed",
            bottom: 0,
            left: 0,
            right: 0,
            zIndex: 100,
            backgroundColor: colors.cardDark,
            color: colors.white,
            borderTop: `1px solid ${colors.borderDark}`,
            padding: "0.625rem 1.25rem",
            textAlign: "center",
            fontSize: typography.bodySmall,
          }}
        >
          Demo mode — data is saved in this browser only
        </Box>
      ) : null}

      <Modal
        opened={!hasProfile}
        onClose={() => {}}
        withCloseButton={false}
        closeOnClickOutside={false}
        closeOnEscape={false}
        title={`Welcome to ${APP_NAME}`}
        centered={!isMobile}
        fullScreen={isMobile}
        radius={isMobile ? 0 : "lg"}
        padding={isMobile ? "md" : "lg"}
        styles={{
          title: {
            fontWeight: 700,
            letterSpacing: typography.headingLetterSpacing,
            color: colors.text,
          },
        }}
      >
        <form onSubmit={handleSubmit}>
          <Stack gap="md">
            <Text size="sm" c="dimmed">
              Enter your name to get started. Your budgets and transactions
              will stay on this device only.
            </Text>

            <TextInput
              label="First name"
              placeholder="Jane"
              value={firstName}
              onChange={(event) => setFirstName(event.currentTarget.value)}
              required
            />

            <TextInput
              label="Last name"
              placeholder="Doe"
              value={lastName}
              onChange={(event) => setLastName(event.currentTarget.value)}
              required
            />

            {error ? (
              <Text size="sm" c="red">
                {error}
              </Text>
            ) : null}

            <Group justify="flex-end" grow={isMobile}>
              <Button
                type="submit"
                fullWidth={isMobile}
                styles={{
                  root: {
                    backgroundColor: colors.text,
                    borderRadius: layout.cardRadius,
                    fontWeight: 600,
                    minHeight: 44,
                    "&:hover": {
                      backgroundColor: colors.cardDark,
                    },
                  },
                }}
              >
                Start demo
              </Button>
            </Group>
          </Stack>
        </form>
      </Modal>
    </Box>
  );
}
