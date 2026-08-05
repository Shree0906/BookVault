"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: number | string;
  subtitle?: string;
  icon: LucideIcon;
}

export default function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
}: StatCardProps) {
  return (
    <motion.div
      whileHover={{
        y: -6,
        scale: 1.02,
      }}
      transition={{
        duration: 0.2,
      }}
      className="
        group
        rounded-2xl
        border
        border-border
        bg-card
        p-6
        shadow-sm
        transition-all
        hover:shadow-xl
      "
    >
      <div className="mb-8 flex items-center justify-between">
        <div className="rounded-xl bg-blue-600/10 p-3 text-blue-500 transition-colors group-hover:bg-blue-600 group-hover:text-white">
          <Icon size={22} />
        </div>
      </div>

      <h2 className="text-4xl font-bold tracking-tight">
        {value}
      </h2>

      <p className="mt-2 text-sm font-medium">
        {title}
      </p>

      {subtitle && (
        <p className="mt-1 text-sm text-muted-foreground">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}