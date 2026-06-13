import { ApiResponse, UserCreateDto, UserDto } from "../../constants/types";
import { useAsyncFn } from "react-use";
import { FormErrors, useForm } from "@mantine/form";
import {
  Alert,
  Button,
  Group,
  SegmentedControl,
  Stack,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import api from "../../config/axios";
import { showNotification } from "@mantine/notifications";
import { createStyles } from "@mantine/emotion";
import { ContentCard } from "../../components/ui/content-card";
import { colors, layout, typography } from "../../styles/design-tokens";
import { useState } from "react";

type AuthMode = "signin" | "signup";

type LoginRequest = {
  userName: string;
  password: string;
};

type SignUpRequest = UserCreateDto & {
  confirmPassword: string;
};

type LoginResponse = ApiResponse<boolean>;
type SignUpResponse = ApiResponse<UserDto>;

const applyApiErrors = (
  errors: ApiResponse<unknown>["errors"],
  setErrors: (errors: FormErrors) => void
) => {
  const formErrors: FormErrors = errors.reduce((prev, curr) => {
    Object.assign(prev, { [curr.property]: curr.message });
    return prev;
  }, {} as FormErrors);
  setErrors(formErrors);
};

export const LoginPage = ({
  fetchCurrentUser,
}: {
  fetchCurrentUser: () => void;
}) => {
  const { classes } = useStyles();
  const [mode, setMode] = useState<AuthMode>("signin");

  const loginForm = useForm<LoginRequest>({
    initialValues: {
      userName: "",
      password: "",
    },
    validate: {
      userName: (value) =>
        value.length <= 0 ? "Username must not be empty" : null,
      password: (value) =>
        value.length <= 0 ? "Password must not be empty" : null,
    },
  });

  const signUpForm = useForm<SignUpRequest>({
    initialValues: {
      firstName: "",
      lastName: "",
      userName: "",
      password: "",
      confirmPassword: "",
    },
    validate: {
      firstName: (value) =>
        value.trim().length <= 0 ? "First name is required" : null,
      lastName: (value) =>
        value.trim().length <= 0 ? "Last name is required" : null,
      userName: (value) =>
        value.trim().length <= 0 ? "Username is required" : null,
      password: (value) =>
        value.length < 8 ? "Password must be at least 8 characters" : null,
      confirmPassword: (value, values) =>
        value !== values.password ? "Passwords do not match" : null,
    },
  });

  const authenticate = async (userName: string, password: string) => {
    const response = await api.post<LoginResponse>(`/api/authenticate`, {
      userName,
      password,
    });

    if (response.data.hasErrors) {
      applyApiErrors(response.data.errors, loginForm.setErrors);
      return false;
    }

    if (response.data.data) {
      showNotification({ message: "Successfully logged in", color: "green" });
      fetchCurrentUser();
      return true;
    }

    return false;
  };

  const [, submitLogin] = useAsyncFn(async (values: LoginRequest) => {
    await authenticate(values.userName, values.password);
  }, []);

  const [, submitSignUp] = useAsyncFn(async (values: SignUpRequest) => {
    const payload: UserCreateDto = {
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      userName: values.userName.trim(),
      password: values.password,
    };

    const response = await api.post<SignUpResponse>(`/api/users`, payload);

    if (response.data.hasErrors) {
      applyApiErrors(response.data.errors, signUpForm.setErrors);
      return;
    }

    if (response.data.data) {
      showNotification({
        message: "Account created — signing you in",
        color: "green",
      });
      await authenticate(payload.userName, payload.password);
    }
  }, []);

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    loginForm.clearErrors();
    signUpForm.clearErrors();
  };

  return (
    <div className={classes.pageContainer}>
      <ContentCard variant="light" className={classes.formCard}>
        <Stack gap="xl">
          <Stack gap="md">
            <SegmentedControl
              fullWidth
              value={mode}
              onChange={(value) => switchMode(value as AuthMode)}
              data={[
                { label: "Sign in", value: "signin" },
                { label: "Sign up", value: "signup" },
              ]}
              styles={{
                root: {
                  backgroundColor: colors.white,
                  border: `1px solid ${colors.border}`,
                  borderRadius: "999px",
                  padding: 4,
                },
                indicator: {
                  backgroundColor: colors.text,
                  borderRadius: "999px",
                },
                label: {
                  fontWeight: 600,
                  fontSize: typography.bodySmall,
                  "&[data-active]": {
                    color: colors.white,
                  },
                },
              }}
            />

            <Stack gap={6}>
              <Title order={1} className={classes.title}>
                {mode === "signin" ? "Sign in" : "Create account"}
              </Title>
              <Text className={classes.subtitle}>
                {mode === "signin"
                  ? "Enter your credentials to continue"
                  : "Fill in your details to get started"}
              </Text>
            </Stack>
          </Stack>

          {mode === "signin" ? (
            <>
              {loginForm.errors[""] && (
                <Alert color="red" variant="light">
                  <Text size="sm">{loginForm.errors[""]}</Text>
                </Alert>
              )}

              <form onSubmit={loginForm.onSubmit(submitLogin)}>
                <Stack gap="lg">
                  <TextInput
                    label="Username"
                    placeholder="Enter your username"
                    {...loginForm.getInputProps("userName")}
                  />
                  <TextInput
                    label="Password"
                    type="password"
                    placeholder="Enter your password"
                    {...loginForm.getInputProps("password")}
                  />
                  <Button
                    type="submit"
                    fullWidth
                    className={classes.submitButton}
                    styles={primaryButtonStyles}
                  >
                    Sign in
                  </Button>
                </Stack>
              </form>
            </>
          ) : (
            <>
              {signUpForm.errors[""] && (
                <Alert color="red" variant="light">
                  <Text size="sm">{signUpForm.errors[""]}</Text>
                </Alert>
              )}

              <form onSubmit={signUpForm.onSubmit(submitSignUp)}>
                <Stack gap="lg">
                  <Group grow align="flex-start">
                    <TextInput
                      label="First name"
                      placeholder="Jane"
                      {...signUpForm.getInputProps("firstName")}
                    />
                    <TextInput
                      label="Last name"
                      placeholder="Doe"
                      {...signUpForm.getInputProps("lastName")}
                    />
                  </Group>
                  <TextInput
                    label="Username"
                    placeholder="Choose a username"
                    {...signUpForm.getInputProps("userName")}
                  />
                  <TextInput
                    label="Password"
                    type="password"
                    placeholder="At least 8 characters"
                    {...signUpForm.getInputProps("password")}
                  />
                  <TextInput
                    label="Confirm password"
                    type="password"
                    placeholder="Re-enter your password"
                    {...signUpForm.getInputProps("confirmPassword")}
                  />
                  <Button
                    type="submit"
                    fullWidth
                    className={classes.submitButton}
                    styles={primaryButtonStyles}
                  >
                    Create account
                  </Button>
                </Stack>
              </form>
            </>
          )}

          <Text className={classes.switchHint} ta="center">
            {mode === "signin" ? (
              <>
                Don&apos;t have an account?{" "}
                <button
                  type="button"
                  className={classes.switchLink}
                  onClick={() => switchMode("signup")}
                >
                  Sign up
                </button>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <button
                  type="button"
                  className={classes.switchLink}
                  onClick={() => switchMode("signin")}
                >
                  Sign in
                </button>
              </>
            )}
          </Text>
        </Stack>
      </ContentCard>
    </div>
  );
};

const primaryButtonStyles = {
  root: {
    backgroundColor: colors.text,
    color: colors.white,
    marginTop: "0.5rem",
    "&:hover": {
      backgroundColor: colors.cardDark,
    },
  },
};

const useStyles = createStyles(() => ({
  pageContainer: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: layout.pagePaddingX,
    backgroundColor: colors.white,
  },
  formCard: {
    width: "100%",
    maxWidth: "28rem",
  },
  title: {
    fontSize: typography.displaySize,
    fontWeight: 700,
    letterSpacing: typography.headingLetterSpacing,
    color: colors.text,
    lineHeight: 1.08,
  },
  subtitle: {
    fontSize: typography.bodySmall,
    color: colors.textMuted,
  },
  submitButton: {
    borderRadius: layout.cardRadius,
    fontWeight: 600,
  },
  switchHint: {
    fontSize: typography.bodySmall,
    color: colors.textMuted,
  },
  switchLink: {
    background: "none",
    border: "none",
    padding: 0,
    color: colors.text,
    fontWeight: 600,
    cursor: "pointer",
    textDecoration: "underline",
    textUnderlineOffset: "3px",
  },
}));

export default LoginPage;
