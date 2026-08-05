"use client";

import AppLogo from "./AppLogo";
import NavItem from "./NavItem";
import NavSection from "./NavSection";

import { MAIN_NAVIGATION } from "@/constants/navigation";

export default function AppSidebar() {
  return (
    <aside
      className="
        hidden
        lg:flex
        w-72
        shrink-0
        sticky
        top-0
        h-screen
        flex-col
        border-r
        border-border
        bg-card/50
        backdrop-blur-xl
      "
    >
      <div className="space-y-10 p-6">

        <AppLogo />

        <nav>

          <NavSection title="Main">

            {MAIN_NAVIGATION.map((item) => (
              <NavItem
                key={item.href}
                item={item}
              />
            ))}

          </NavSection>

        </nav>

      </div>

    </aside>
  );
}