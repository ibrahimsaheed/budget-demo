import { Container, Stack } from "@mantine/core";
import { createStyles } from "@mantine/emotion";
import { layout } from "../../styles/design-tokens";

type PageLayoutProps = {
  children: React.ReactNode;
  size?: "md" | "lg" | "xl" | "sm";
};

export const PageLayout = ({ children, size = "xl" }: PageLayoutProps) => {
  const { classes } = useStyles();

  return (
    <Container size={size} className={classes.root}>
      <Stack gap={layout.sectionGap}>{children}</Stack>
    </Container>
  );
};

const useStyles = createStyles(() => ({
  root: {
    paddingTop: layout.pagePaddingY,
    paddingBottom: layout.pagePaddingY,
    paddingLeft: layout.pagePaddingX,
    paddingRight: layout.pagePaddingX,
    maxWidth: layout.pageMaxWidth,
  },
}));
