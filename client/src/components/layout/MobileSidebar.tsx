"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { useState } from "react";
import AppLogo from "./AppLogo";

import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

import { Button } from "@/components/ui/button";

import { MAIN_NAVIGATION } from "@/constants/navigation";

export default function MobileSidebar() {
  const pathname = usePathname();
const [open, setOpen] = useState(false);
  return (
    <Sheet
  open={open}
  onOpenChange={setOpen}
>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>

      <SheetContent
        side="left"
        className="w-72 p-0"
      >
        <div className="flex h-full flex-col px-6 py-6">

          <div className="mb-10">
            <AppLogo />
          </div>

          <nav className="space-y-3">

            {MAIN_NAVIGATION.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-medium transition-all ${
                    pathname === item.href
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground hover:bg-muted"
                  }`}
                >
                  <Icon className="h-5 w-5 shrink-0" />

                  <span>{item.title}</span>
                </Link>
              );
            })}

          </nav>

        </div>
      </SheetContent>
    </Sheet>
  );
}