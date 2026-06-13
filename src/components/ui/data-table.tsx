import { Table, TableProps } from "@mantine/core";
import { createStyles } from "@mantine/emotion";
import { colors } from "../../styles/design-tokens";
import { ContentCard } from "./content-card";

type DataTableCardProps = {
  children: React.ReactNode;
};

export const DataTableCard = ({ children }: DataTableCardProps) => (
  <ContentCard>
    <div style={{ overflowX: "auto" }}>{children}</div>
  </ContentCard>
);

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

const useTableStyles = createStyles(() => ({
  table: {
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
