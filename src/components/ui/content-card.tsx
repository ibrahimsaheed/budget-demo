import { Box } from "@mantine/core";
import { createStyles } from "@mantine/emotion";
import { colors, layout } from "../../styles/design-tokens";

type CardVariant = "light" | "dark";

type ContentCardProps = {
  children: React.ReactNode;
  variant?: CardVariant;
  className?: string;
};

export const ContentCard = ({
  children,
  variant = "light",
  className,
}: ContentCardProps) => {
  const { classes, cx } = useStyles({ variant });

  return (
    <Box className={cx(classes.card, className)}>
      {children}
    </Box>
  );
};

const useStyles = createStyles((_, { variant }: { variant: CardVariant }) => ({
  card: {
    backgroundColor: variant === "dark" ? colors.cardDark : colors.cardLight,
    color: variant === "dark" ? colors.white : colors.text,
    borderRadius: layout.cardRadius,
    padding: layout.cardPadding,
    border: `1px solid ${variant === "dark" ? colors.borderDark : colors.border}`,
    width: "100%",
  },
}));
