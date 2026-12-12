import { useEffect, useState, type ReactNode } from "react";
import { useQueryClient } from "@tanstack/react-query";
import * as SecureStore from "expo-secure-store";
import { setUnauthorizedHandler, tokenStorage } from "../../lib/http";
import { login as loginRequest } from "./api/authApi";
import { AuthContext } from "./authContext";
import type { CurrentUser, LoginRequest } from "./types/auth";

const USER_KEY = "stayflow.user";

// Same checks as readStoredUser in the web app, but async (SecureStore).
async function readStoredUser(): Promise<CurrentUser | null> {
  const token = await tokenStorage.get();
  const raw = await SecureStore.getItemAsync(USER_KEY);

  if (!raw || !token) {
    return null;
  }

  const user = JSON.parse(raw) as CurrentUser;

  if (new Date(user.expiresAt) <= new Date()) {
    await tokenStorage.clear();
    await SecureStore.deleteItemAsync(USER_KEY);
    return null;
  }

  return user;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<CurrentUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const queryClient = useQueryClient();

  useEffect(() => {
    async function loadSession() {
      const storedUser = await readStoredUser();
      setUser(storedUser);
      setIsLoading(false);
    }

    loadSession();
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(() => {
      SecureStore.deleteItemAsync(USER_KEY);
      queryClient.clear();
      setUser(null);
    });

    return () => {
      setUnauthorizedHandler(null);
    };
  }, [queryClient]);

  const login = async (request: LoginRequest) => {
    const response = await loginRequest(request);

    const currentUser: CurrentUser = {
      userId: response.userId,
      email: response.email,
      fullName: response.fullName,
      roles: response.roles,
      expiresAt: response.expiresAt,
      permissions: response.permissions,
      hotelId: response.hotelId,
    };

    await tokenStorage.set(response.accessToken);
    await SecureStore.setItemAsync(USER_KEY, JSON.stringify(currentUser));
    setUser(currentUser);
  };

  const logout = async () => {
    await tokenStorage.clear();
    await SecureStore.deleteItemAsync(USER_KEY);
    queryClient.clear();
    setUser(null);
  };

  const hasPermission = (permission: string) =>
    user?.permissions.includes(permission) ?? false;

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: user !== null,
        isLoading,
        login,
        logout,
        hasPermission,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
