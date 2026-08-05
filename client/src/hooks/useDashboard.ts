"use client";

import { useEffect, useState } from "react";

import { getDashboardStats } from "@/services/book.service";
import { DashboardStats } from "@/types/dashboard";

export function useDashboard() {
  const [stats, setStats] =
    useState<DashboardStats | null>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDashboard() {
      try {
        const response =
          await getDashboardStats();

        setStats(response.data);
      } finally {
        setLoading(false);
      }
    }

    fetchDashboard();
  }, []);

  return {
    stats,
    loading,
  };
}