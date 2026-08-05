"use client";

import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

interface FloatingAddButtonProps {
  onClick: () => void;
}

export default function FloatingAddButton({
  onClick,
}: FloatingAddButtonProps) {
  return (
    <Button
      onClick={onClick}
      size="icon"
      className="
        fixed
        bottom-6
        right-6
        z-50
        h-14
        w-14
        rounded-full
        shadow-2xl
        lg:hidden
      "
    >
      <Plus className="h-6 w-6" />
    </Button>
  );
}