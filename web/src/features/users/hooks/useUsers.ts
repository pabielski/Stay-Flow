import { useQuery } from "@tanstack/react-query";
import { getUsers, userKeys } from "../api/usersApi";

export function useUsers() {
  const query = useQuery({
    queryKey: userKeys.all,
    queryFn: getUsers,
  });

  return {
    users: query.data ?? [],
    isLoading: query.isPending,
    error: query.error?.message ?? null,
  };
}
