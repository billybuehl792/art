import adminApiClient from "@/api/adminApi";
import type { LoginRequest, LoginResponse } from "@/types/auth";

export const authEndpoints = {
  auth: {
    me: { get: () => adminApiClient.get<LoginResponse>("/auth/me") },
    login: {
      post: (body: LoginRequest) =>
        adminApiClient.post<LoginResponse>("/auth/login", body),
    },
    logout: { post: () => adminApiClient.post<LoginResponse>("/auth/logout") },
  },
};
