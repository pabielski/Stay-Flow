import { useState, type ReactNode } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { tokenStorage } from "../../lib/http";
import { login as loginRequest } from "./api/authApi";
import { AuthContext } from "./authContext";
import type { CurrentUser, LoginRequest } from "./types/auth";

const USER_KEY = "stayflow.user";

function readStoredUser(): CurrentUser | null {
  const raw = localStorage.getItem(USER_KEY);

  if (!raw || !tokenStorage.get()) {
    return null;
  }

  const user = JSON.parse(raw) as CurrentUser;

  // Expired session or data saved by an older app version (e.g. before
  // permissions were added): force a fresh login instead of crashing.
  const isOutdated = !Array.isArray(user.permissions);

  if (isOutdated || new Date(user.expiresAt) <= new Date()) {
    tokenStorage.clear();
    localStorage.removeItem(USER_KEY);
    return null;
  }

  return user;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<CurrentUser | null>(readStoredUser);
  const queryClient = useQueryClient();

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

    tokenStorage.set(response.accessToken);
    localStorage.setItem(USER_KEY, JSON.stringify(currentUser));
    setUser(currentUser);
  };

  const logout = () => {
    tokenStorage.clear();
    localStorage.removeItem(USER_KEY);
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
        login,
        logout,
        hasPermission,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
