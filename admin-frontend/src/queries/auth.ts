import { mutationOptions, queryOptions } from "@tanstack/react-query";
import { authEndpoints } from "@/endpoints/auth";
import { AUTH_KEY } from "@/constants/auth";

export const authQueries = {
  me: {
    get: () =>
      queryOptions({
        queryKey: [...AUTH_KEY, "me"] as const,
        staleTime: Infinity,
        queryFn: authEndpoints.auth.me.get,
      }),
  },
  login: {
    post: () =>
      mutationOptions({
        mutationKey: [...AUTH_KEY, "login"] as const,
        mutationFn: authEndpoints.auth.login.post,
        onSuccess: (_, __, ___, { client }) =>
          client.invalidateQueries({ queryKey: AUTH_KEY }),
      }),
  },
  logout: {
    post: () =>
      mutationOptions({
        mutationKey: [...AUTH_KEY, "logout"] as const,
        mutationFn: authEndpoints.auth.logout.post,
        onSuccess: (_, __, ___, { client }) =>
          client.invalidateQueries({ queryKey: AUTH_KEY }),
      }),
  },
};
