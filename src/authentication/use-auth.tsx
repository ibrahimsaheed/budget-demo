import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { ApiError, UserDto } from "../constants/types";
import { routes } from "../routes";
import {
  DEMO_STORAGE_RESET_EVENT,
  DEMO_USER_ID,
  getProfile,
  resetDemo,
  type DemoProfile,
} from "../services/storageService";

type AuthState = {
  user: UserDto | null;
  errors: ApiError[];
  refetchUser: () => void;
  logout: () => void;
};

const INITIAL_STATE: AuthState = {
  user: null,
  errors: [],
  refetchUser: undefined as never,
  logout: undefined as never,
};

export const AuthContext = createContext<AuthState>(INITIAL_STATE);

export const profileToUser = (profile: DemoProfile | null): UserDto | null => {
  if (!profile?.firstName || !profile?.lastName) {
    return null;
  }

  return {
    id: DEMO_USER_ID,
    firstName: profile.firstName,
    lastName: profile.lastName,
    userName: `${profile.firstName}.${profile.lastName}`,
  };
};

type DemoAuthProviderProps = {
  children: ReactNode;
};

export const DemoAuthProvider = ({ children }: DemoAuthProviderProps) => {
  const [errors] = useState<ApiError[]>([]);
  const [user, setUser] = useState<UserDto | null>(() =>
    profileToUser(getProfile())
  );

  const refetchUser = useCallback(() => {
    setUser(profileToUser(getProfile()));
  }, []);

  useEffect(() => {
    const handleStorageReset = (): void => {
      setUser(null);
    };

    window.addEventListener(DEMO_STORAGE_RESET_EVENT, handleStorageReset);
    return () => {
      window.removeEventListener(DEMO_STORAGE_RESET_EVENT, handleStorageReset);
    };
  }, []);

  const logout = useCallback(() => {
    resetDemo();
    window.location.assign(routes.home);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        errors,
        refetchUser,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthState {
  return useContext(AuthContext);
}

export function useUser(): UserDto {
  const { user } = useContext(AuthContext);
  if (!user) {
    throw new Error(`useUser must be used within an authenticated app`);
  }
  return user;
}

export const mapUser = (user: UserDto): UserDto => ({
  id: user.id,
  firstName: user.firstName,
  lastName: user.lastName,
  userName: user.userName,
});
