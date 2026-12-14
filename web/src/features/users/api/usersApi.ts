import { apiFetch } from "../../../lib/http";
import type { CreateUserRequest, UpdateUserRequest, User } from "../types/user";
export const userKeys = {
  all: ["users"] as const,
};

export function getUsers() {
  return apiFetch<User[]>("/api/users");
}

export function createUser(request: CreateUserRequest) {
  return apiFetch<User>("/api/users", {
    method: "POST",
    body: JSON.stringify(request),
  });
}
export function updateUser(id: number, request: UpdateUserRequest) {
  return apiFetch<void>(`/api/users/${id}`, {
    method: "PUT",
    body: JSON.stringify(request),
  });
}

export function deactivateUser(id: number) {
  return apiFetch<void>(`/api/users/${id}/deactivate`, { method: "POST" });
}

export function activateUser(id: number) {
  return apiFetch<void>(`/api/users/${id}/activate`, { method: "POST" });
}
