import adminApi from "@/api/adminApi";
import type { LoginRequest, LoginResponse } from "@/types/auth";

export const authEndpoints = {
  auth: {
    me: {
      get: () =>
        adminApi.get<LoginResponse>("/auth/me").then((res) => res.data),
    },
    login: {
      post: (body: LoginRequest) =>
        adminApi
          .post<LoginResponse>("/auth/login", body)
          .then((res) => res.data),
    },
    logout: {
      post: () =>
        adminApi.post<LoginResponse>("/auth/logout").then((res) => res.data),
    },
  },
};
