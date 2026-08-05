"use client";

import { motion } from "framer-motion";

export default function WelcomeBanner() {
  const hour = new Date().getHours();

  const greeting =
    hour < 12
      ? "Good Morning"
      : hour < 18
      ? "Good Afternoon"
      : "Good Evening";

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mb-8"
    >
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
  {greeting}!
</h1>

      <p className="mt-2 text-muted-foreground text-base md:text-lg">
        Welcome back. Here is your reading journey.
      </p>
    </motion.section>
  );
}