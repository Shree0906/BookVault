"use client";

import { Book } from "@/types/book";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface SearchResultCardProps {
  book: Book;
}

export default function SearchResultCard({
  book,
}: SearchResultCardProps) {
  return (
    <div className="flex items-center justify-between rounded-xl border p-4">

      <div>
        <h3 className="font-semibold">
          {book.title}
        </h3>

        <p className="text-sm text-muted-foreground">
          {book.author}
        </p>

        <Badge className="mt-2">
          {book.status}
        </Badge>
      </div>

      <Button variant="secondary">
        Already Added
      </Button>

    </div>
  );
}