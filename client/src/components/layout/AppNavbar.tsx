"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { toast } from "sonner";
import { usePathname } from "next/navigation";

import { logout } from "@/services/auth.service";

import { Button } from "@/components/ui/button";

import ThemeToggle from "./ThemeToggle";
import MobileSidebar from "./MobileSidebar";
import AppLogo from "./AppLogo";

export default function AppNavbar() {
  const router = useRouter();

  async function handleLogout() {
    try {
      await logout();

      toast.success(
        "Logged out successfully."
      );

      router.replace("/login");
      router.refresh();

    } catch {

      toast.error(
        "Failed to logout."
      );

    }
  }

  return (
    <header className="sticky top-0 z-50 flex h-20 items-center justify-between border-b border-border bg-background/80 px-4 backdrop-blur-xl md:px-8">

      <div className="flex items-center gap-3">

        <MobileSidebar />

        <div className="flex items-center gap-2 lg:hidden">
  <AppLogo />
</div>

      </div>

      <div className="flex items-center gap-3">

        <ThemeToggle />

        <Button
          variant="outline"
          onClick={handleLogout}
        >
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </Button>

      </div>

    </header>
  );
}