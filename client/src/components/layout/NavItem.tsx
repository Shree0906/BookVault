"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import clsx from "clsx";

import { NavigationItem } from "@/types/navigation";

interface NavItemProps {
  item: NavigationItem;
}

export default function NavItem({
  item,
}: NavItemProps) {
  const pathname = usePathname();

  const isActive = pathname === item.href;

  const Icon = item.icon;

  return (
    <Link href={item.href}>
      <motion.div
        whileHover={{ x: 6 }}
        whileTap={{ scale: 0.98 }}
        className={clsx(
          "flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-200",
          isActive
            ? "bg-blue-600 text-white shadow-lg"
            : "text-muted-foreground hover:bg-zinc-800 hover:text-white"
        )}
      >
        <Icon size={20} />

        <span className="font-medium">
          {item.title}
        </span>
      </motion.div>
    </Link>
  );
}