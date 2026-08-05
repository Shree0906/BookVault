import apiClient from "@/lib/axios";
import { AuthResponse } from "@/types/auth";

export async function login(
  email: string,
  password: string
) {
  const { data } = await apiClient.post<AuthResponse>(
    "/auth/login",
    {
      email,
      password,
    }
  );

  return data;
}

export async function register(
  name: string,
  email: string,
  password: string
) {
  const { data } = await apiClient.post<AuthResponse>(
    "/auth/register",
    {
      name,
      email,
      password,
    }
  );

  return data;
}

export async function logout() {
  await apiClient.post("/auth/logout");
}