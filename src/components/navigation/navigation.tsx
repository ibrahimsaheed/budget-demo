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
} from "@mantine/core";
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

const DesktopNavLinks = () => {
  const { classes, cx } = useStyles();
  const { pathname } = useLocation();
  const [active, setActive] = useState(mainNavLinks[0]?.to ?? "");

  useEffect(() => {
    setActive(pathname);
  }, [pathname]);

  return (
    <Group gap={6} justify="center" wrap="wrap" className={classes.centerCluster}>
      {mainNavLinks.map((item) => (
        <Button
          key={item.to}
          size="compact-sm"
          component={NavLink}
          to={item.to}
          className={cx(classes.navLink, {
            [classes.navLinkActive]: active === item.to,
          })}
          variant="subtle"
        >
          {item.text}
        </Button>
      ))}
    </Group>
  );
};

export const PrimaryNavigation: React.FC<PrimaryNavigationProps> = ({
  user,
}) => {
  const { classes } = useStyles();
  const navigate = useNavigate();
  const { logout } = useAuth();

  if (!user) {
    return null;
  }

  return (
    <Box component="header" className={classes.shell}>
      <Container size="xl" px={{ base: "md", sm: "xl" }} fluid>
        <div className={classes.grid}>
          <NavLink to={routes.root} className={classes.brandLink}>
            <Text className={classes.brand}>{APP_NAME}</Text>
          </NavLink>

          <DesktopNavLinks />

          <Group gap="sm" justify="flex-end" wrap="nowrap" className={classes.rightCluster}>
            <Menu position="bottom-end" withinPortal>
              <Menu.Target>
                <Avatar className={classes.pointer} size="md">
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
    gridTemplateColumns: "1fr auto 1fr",
    alignItems: "center",
    width: "100%",
    gap: theme.spacing.md,
    minHeight: NAVBAR_HEIGHT,
    [`@media (max-width: ${theme.breakpoints.md})`]: {
      gridTemplateColumns: "1fr",
      rowGap: theme.spacing.sm,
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
    [`@media (max-width: ${theme.breakpoints.md})`]: {
      justifyContent: "flex-start",
    },
  },
  rightCluster: {
    justifySelf: "end",
    [`@media (max-width: ${theme.breakpoints.md})`]: {
      justifySelf: "stretch",
      justifyContent: "flex-start",
    },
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
