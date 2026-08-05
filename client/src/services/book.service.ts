import apiClient from "@/lib/axios";
import { DashboardResponse } from "@/types/dashboard";

export async function getDashboardStats() {
  const { data } =
    await apiClient.get<DashboardResponse>(
      "/books/dashboard"
    );

  return data;
}