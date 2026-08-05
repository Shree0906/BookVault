"use client";

import {
  BookMarked,
  BookOpen,
  CheckCircle2,
  Clock3,
} from "lucide-react";

import StatCard from "./StatCard";

import { useDashboard } from "@/hooks/useDashboard";

export default function DashboardStats() {
  const { stats, loading } = useDashboard();

  if (loading) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="h-40 animate-pulse rounded-2xl bg-muted"
          />
        ))}
      </div>
    );
  }

  if (!stats) {
    return (
      <p className="text-center text-muted-foreground">
        Failed to load dashboard.
      </p>
    );
  }

  return (
    <section className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        title="Total Books"
        value={stats.totalBooks}
        subtitle="Books in your library"
        icon={BookOpen}
      />

      <StatCard
        title="Currently Reading"
        value={stats.readingBooks}
        subtitle="Keep reading!"
        icon={BookMarked}
      />

      <StatCard
        title="Completed"
        value={stats.completedBooks}
        subtitle="Finished books"
        icon={CheckCircle2}
      />

      <StatCard
        title="Want To Read"
        value={stats.wantToReadBooks}
        subtitle="Your wishlist"
        icon={Clock3}
      />
    </section>
  );
}