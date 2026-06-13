import { Box, Group, Stack, Table, TableProps, Text } from "@mantine/core";
import { createStyles } from "@mantine/emotion";
import { colors, layout } from "../../styles/design-tokens";
import { ContentCard } from "./content-card";

type DataTableCardProps = {
  children: React.ReactNode;
  scrollable?: boolean;
};

export const DataTableCard = ({
  children,
  scrollable = true,
}: DataTableCardProps) => {
  const { classes } = useScrollStyles();

  return (
    <ContentCard>
      {scrollable ? (
        <Box className={classes.scrollWrapper}>{children}</Box>
      ) : (
        children
      )}
    </ContentCard>
  );
};

export const AppTable = ({ className, ...props }: TableProps) => {
  const { classes, cx } = useTableStyles();

  return (
    <Table
      {...props}
      className={cx(classes.table, className)}
      highlightOnHover
      verticalSpacing="sm"
    />
  );
};

export type MobileRecordField = {
  label: string;
  value: React.ReactNode;
};

type MobileRecordCardProps = {
  fields: MobileRecordField[];
  actions?: React.ReactNode;
};

export const MobileRecordCard = ({ fields, actions }: MobileRecordCardProps) => {
  const { classes } = useMobileCardStyles();

  return (
    <Box className={classes.card}>
      <Stack gap="xs">
        {fields.map((field) => (
          <Group key={field.label} justify="space-between" align="flex-start" wrap="nowrap">
            <Text size="xs" c="dimmed" tt="uppercase" fw={600} className={classes.label}>
              {field.label}
            </Text>
            <Box className={classes.value}>{field.value}</Box>
          </Group>
        ))}
      </Stack>
      {actions ? <Box className={classes.actions}>{actions}</Box> : null}
    </Box>
  );
};

type MobileRecordListProps = {
  children: React.ReactNode;
};

export const MobileRecordList = ({ children }: MobileRecordListProps) => {
  const { classes } = useMobileCardStyles();

  return <Stack gap="sm" className={classes.list}>{children}</Stack>;
};

const useScrollStyles = createStyles((theme) => ({
  scrollWrapper: {
    overflowX: "auto",
    WebkitOverflowScrolling: "touch",
    position: "relative",
    marginInline: `calc(-1 * ${layout.cardPadding})`,
    paddingInline: layout.cardPadding,
    "&::after": {
      content: '""',
      position: "sticky",
      float: "right",
      right: 0,
      top: 0,
      width: 28,
      height: "100%",
      marginTop: "-100%",
      pointerEvents: "none",
      background: `linear-gradient(to left, ${colors.cardLight}, transparent)`,
      [`@media (min-width: ${theme.breakpoints.md})`]: {
        display: "none",
      },
    },
  },
}));

const useTableStyles = createStyles(() => ({
  table: {
    minWidth: 640,
    "& thead tr th": {
      backgroundColor: "transparent",
    },
    "& tbody tr:last-of-type td": {
      borderBottom: "none",
    },
    "& tbody tr:hover": {
      backgroundColor: "rgba(0, 0, 0, 0.02)",
    },
    "& tbody tr td": {
      color: colors.text,
    },
  },
}));

const useMobileCardStyles = createStyles((theme) => ({
  list: {
    [`@media (min-width: ${theme.breakpoints.md})`]: {
      display: "none",
    },
  },
  card: {
    backgroundColor: colors.white,
    border: `1px solid ${colors.border}`,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
  },
  label: {
    flexShrink: 0,
    minWidth: "6rem",
  },
  value: {
    textAlign: "right",
    flex: 1,
    minWidth: 0,
    wordBreak: "break-word",
  },
  actions: {
    marginTop: theme.spacing.sm,
    paddingTop: theme.spacing.sm,
    borderTop: `1px solid ${colors.border}`,
  },
}));
