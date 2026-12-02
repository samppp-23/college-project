import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createUser, fetchUser, fetchUsers } from "../api/users.js";

export const useUsers = () =>
  useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });

export const useUser = (id) =>
  useQuery({
    queryKey: ["users", id],
    queryFn: () => fetchUser(id),
    enabled: Boolean(id),
  });

export function useCreateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createUser,
    onSuccess: (created) => {
      // JSONPlaceholder does not persist writes, so patch the cache locally.
      queryClient.setQueryData(["users"], (old = []) => [...old, created]);

      // For a real API, prefer:
      // queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });
}
