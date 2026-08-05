import {
  BookOpen,
  Compass,
  LayoutDashboard,
  Settings,
} from "lucide-react";

import { NavigationItem } from "@/types/navigation";

export const MAIN_NAVIGATION: NavigationItem[] = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "My Library",
    href: "/books",
    icon: BookOpen,
  },
  {
    title: "Discover",
    href: "/discover",
    icon: Compass,
  },
  
];

export const GENERAL_NAVIGATION: NavigationItem[] = [
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
  },
];