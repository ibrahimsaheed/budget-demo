import { Center, Loader } from "@mantine/core";
import { colors } from "../../styles/design-tokens";

export const AuthLoader = () => (
  <Center
    style={{
      minHeight: "100vh",
      backgroundColor: colors.white,
    }}
  >
    <Loader color="dark" size="lg" />
  </Center>
);
