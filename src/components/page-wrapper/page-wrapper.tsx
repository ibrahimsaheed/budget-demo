import { createStyles } from "@mantine/emotion";
import { UserDto } from "../../constants/types";
import { PrimaryNavigation } from "../navigation/navigation";
import { Box } from "@mantine/core";
import { colors } from "../../styles/design-tokens";

type PageWrapperProps = {
  user?: UserDto;
  children?: React.ReactNode;
};

export const PageWrapper: React.FC<PageWrapperProps> = ({ user, children }) => {
  const { classes } = useStyles();

  return (
    <Box className={classes.root}>
      <PrimaryNavigation user={user} />
      <Box component="main" className={classes.mainContent}>
        {children}
      </Box>
    </Box>
  );
};

const useStyles = createStyles(() => ({
  root: {
    minHeight: "100vh",
    backgroundColor: colors.white,
  },
  mainContent: {
    width: "100%",
  },
}));
