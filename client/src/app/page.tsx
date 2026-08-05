"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import apiClient from "@/lib/axios";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    async function checkAuth() {
      try {
        await apiClient.get("/books/dashboard");
        router.replace("/dashboard");
      } catch {
        router.replace("/login");
      }
    }

    checkAuth();
  }, [router]);

  return (
    <div className="flex h-screen items-center justify-center">
      Loading...
    </div>
  );
}