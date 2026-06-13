import { DemoModeWrapper } from "./components/DemoModeWrapper";
import { Routes } from "./routes/config";
import { DemoAuthProvider } from "./authentication/use-auth";
import { Container, MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";
import "@mantine/dates/styles.css";
import { MantineEmotionProvider } from "@mantine/emotion";
import { appTheme } from "./styles/mantine-theme";
import "./styles/global.css";

function App() {
  return (
    <MantineProvider theme={appTheme} defaultColorScheme="light" forceColorScheme="light">
      <MantineEmotionProvider>
        <DemoAuthProvider>
          <DemoModeWrapper>
            <Notifications position="top-right" autoClose={3000} limit={5} />
            <Container fluid px={0} className="App">
              <Routes />
            </Container>
          </DemoModeWrapper>
        </DemoAuthProvider>
      </MantineEmotionProvider>
    </MantineProvider>
  );
}

export default App;
