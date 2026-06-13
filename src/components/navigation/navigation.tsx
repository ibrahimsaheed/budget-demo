import React, { useEffect, useState } from "react";
import { routes } from "../../routes";
import {
  Menu,
  Container,
  Group,
  Button,
  Avatar,
  Box,
  Text,
  Burger,
  Drawer,
  Stack,
  Divider,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import {
  NAVBAR_HEIGHT,
  NAVBAR_HEIGHT_NUMBER,
} from "../../constants/theme-constants";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { UserDto } from "../../constants/types";
import { useAuth } from "../../authentication/use-auth";
import { createStyles } from "@mantine/emotion";
import { colors, typography } from "../../styles/design-tokens";
import { APP_NAME } from "../../constants/app";

type PrimaryNavigationProps = {
  user?: UserDto;
};

const mainNavLinks: { text: string; to: string }[] = [
  { text: "Home", to: routes.home },
  { text: "Transactions", to: routes.transactionListing },
  { text: "Budgets", to: routes.budgetListing },
  { text: "Calendar", to: routes.calendarListing },
];

type NavLinksProps = {
  fullWidth?: boolean;
  onNavigate?: () => void;
};

const NavLinks = ({ fullWidth = false, onNavigate }: NavLinksProps) => {
  const { classes, cx } = useStyles();
  const { pathname } = useLocation();
  const [active, setActive] = useState(mainNavLinks[0]?.to ?? "");

  useEffect(() => {
    setActive(pathname);
  }, [pathname]);

  return (
    <>
      {mainNavLinks.map((item) => (
        <Button
          key={item.to}
          size={fullWidth ? "md" : "compact-sm"}
          component={NavLink}
          to={item.to}
          fullWidth={fullWidth}
          onClick={onNavigate}
          className={cx(classes.navLink, {
            [classes.navLinkActive]: active === item.to,
          })}
          variant="subtle"
          styles={{
            root: fullWidth
              ? { minHeight: 44, justifyContent: "flex-start" }
              : undefined,
          }}
        >
          {item.text}
        </Button>
      ))}
    </>
  );
};

const DesktopNavLinks = () => {
  const { classes } = useStyles();

  return (
    <Group
      gap={6}
      justify="center"
      wrap="wrap"
      className={classes.centerCluster}
      visibleFrom="md"
    >
      <NavLinks />
    </Group>
  );
};

type MobileNavDrawerProps = {
  opened: boolean;
  onClose: () => void;
  user: UserDto;
  onDemoSettings: () => void;
  onResetDemo: () => void;
};

const MobileNavDrawer = ({
  opened,
  onClose,
  user,
  onDemoSettings,
  onResetDemo,
}: MobileNavDrawerProps) => {
  const handleNav = (action: () => void): void => {
    action();
    onClose();
  };

  return (
    <Drawer
      opened={opened}
      onClose={onClose}
      title={APP_NAME}
      position="right"
      size="xs"
      padding="md"
      hiddenFrom="md"
      styles={{
        title: {
          fontWeight: 700,
          letterSpacing: typography.headingLetterSpacing,
        },
      }}
    >
      <Stack gap="sm">
        <Text size="sm" c="dimmed">
          {user.firstName} {user.lastName}
        </Text>

        <Divider />

        <NavLinks fullWidth onNavigate={onClose} />

        <Divider />

        <Button
          variant="light"
          fullWidth
          styles={{ root: { minHeight: 44, justifyContent: "flex-start" } }}
          onClick={() => handleNav(onDemoSettings)}
        >
          Demo Settings
        </Button>
        <Button
          variant="light"
          color="red"
          fullWidth
          styles={{ root: { minHeight: 44, justifyContent: "flex-start" } }}
          onClick={() => handleNav(onResetDemo)}
        >
          Reset demo
        </Button>
      </Stack>
    </Drawer>
  );
};

export const PrimaryNavigation: React.FC<PrimaryNavigationProps> = ({
  user,
}) => {
  const { classes } = useStyles();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [drawerOpened, { toggle: toggleDrawer, close: closeDrawer }] =
    useDisclosure(false);

  if (!user) {
    return null;
  }

  return (
    <>
      <Box component="header" className={classes.shell}>
        <Container size="xl" px={{ base: "md", sm: "xl" }} fluid>
          <div className={classes.grid}>
            <NavLink to={routes.root} className={classes.brandLink}>
              <Text className={classes.brand}>{APP_NAME}</Text>
            </NavLink>

            <DesktopNavLinks />

            <Group
              gap="sm"
              justify="flex-end"
              wrap="nowrap"
              className={classes.rightCluster}
            >
              <Burger
                opened={drawerOpened}
                onClick={toggleDrawer}
                hiddenFrom="md"
                aria-label="Open navigation menu"
                size="sm"
                styles={{ root: { minWidth: 44, minHeight: 44 } }}
              />

              <Menu position="bottom-end" withinPortal>
                <Menu.Target>
                  <Avatar
                    className={classes.pointer}
                    size="md"
                    visibleFrom="md"
                    styles={{ root: { cursor: "pointer", minWidth: 44, minHeight: 44 } }}
                  >
                    {user.firstName.substring(0, 1)}
                    {user.lastName.substring(0, 1)}
                  </Avatar>
                </Menu.Target>
                <Menu.Dropdown>
                  <Menu.Label>
                    {user.firstName} {user.lastName}
                  </Menu.Label>
                  <Menu.Item onClick={() => navigate(routes.demoSettings)}>
                    Demo Settings
                  </Menu.Item>
                  <Menu.Item onClick={() => logout()}>Reset demo</Menu.Item>
                </Menu.Dropdown>
              </Menu>
            </Group>
          </div>
        </Container>
      </Box>

      <MobileNavDrawer
        opened={drawerOpened}
        onClose={closeDrawer}
        user={user}
        onDemoSettings={() => navigate(routes.demoSettings)}
        onResetDemo={() => logout()}
      />
    </>
  );
};

const useStyles = createStyles((theme) => ({
  shell: {
    backgroundColor: colors.white,
    borderBottom: `1px solid ${colors.border}`,
    minHeight: NAVBAR_HEIGHT_NUMBER + 8,
    display: "flex",
    alignItems: "center",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr auto",
    alignItems: "center",
    width: "100%",
    gap: theme.spacing.md,
    minHeight: NAVBAR_HEIGHT,
    [`@media (min-width: ${theme.breakpoints.md})`]: {
      gridTemplateColumns: "1fr auto 1fr",
    },
  },
  brandLink: {
    textDecoration: "none",
    color: "inherit",
    justifySelf: "start",
  },
  brand: {
    fontSize: "1.125rem",
    fontWeight: 700,
    letterSpacing: typography.headingLetterSpacing,
    color: colors.text,
  },
  centerCluster: {
    justifySelf: "center",
  },
  rightCluster: {
    justifySelf: "end",
  },
  navLink: {
    color: colors.textMuted,
    fontWeight: 500,
    fontSize: typography.bodySmall,
    borderRadius: "999px",
    transition: "all 0.15s ease",
    "&:hover": {
      backgroundColor: colors.cardLight,
      color: colors.text,
    },
  },
  navLinkActive: {
    "&, &:hover": {
      backgroundColor: colors.cardLight,
      color: colors.text,
      fontWeight: 600,
    },
  },
  pointer: {
    cursor: "pointer",
  },
}));
