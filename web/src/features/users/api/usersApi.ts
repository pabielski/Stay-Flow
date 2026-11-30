import { apiFetch } from "../../../lib/http";
import type { CreateUserRequest, User } from "../types/user";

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
