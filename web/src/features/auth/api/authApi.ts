import { apiFetch } from "../../../lib/http";
import type { LoginRequest, LoginResponse } from "../types/auth";

export function login(request: LoginRequest) {
  return apiFetch<LoginResponse>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify(request),
  });
}
