import { createContext } from "react";
import type { CurrentUser, LoginRequest } from "./types/auth";

export type AuthContextValue = {
  user: CurrentUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (request: LoginRequest) => Promise<void>;
  hasPermission: (permission: string) => boolean;
  logout: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextValue | null>(null);
