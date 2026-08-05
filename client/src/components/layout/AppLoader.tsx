"use client";

import { useEffect, useState } from "react";
import { BookOpen } from "lucide-react";

export default function AppLoader({
  children,
}: {
  children: React.ReactNode;
}) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3600);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="flex h-screen flex-col items-center justify-center bg-background">
        <div className="animate-bounce rounded-full bg-muted p-6">
          <BookOpen className="h-12 w-12 text-primary" />
        </div>

        <h1 className="mt-6 text-3xl font-bold text-foreground">
  BookVault
</h1>

        <p className="mt-2 text-muted-foreground">
          Loading your library...
        </p>

        <div className="mt-8 h-1 w-48 overflow-hidden rounded-full bg-muted">
  <div className="h-full w-full animate-pulse rounded-full bg-foreground" />
</div>
      </div>
    );
  }

  return <>{children}</>;
}