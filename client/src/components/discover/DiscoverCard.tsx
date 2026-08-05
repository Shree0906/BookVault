"use client";

import Image from "next/image";
import { useState } from "react";
import { BookOpen, Star } from "lucide-react";
import { toast } from "sonner";

import { CatalogBook } from "@/services/catalog.service";
import { createBook } from "@/services/books.service";
import { BookStatus } from "@/types/book";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface DiscoverCardProps {
  book: CatalogBook;
  alreadyAdded: boolean;
  onAdded: () => void;
}

export default function DiscoverCard({
  book,
  alreadyAdded,
  onAdded,
}: DiscoverCardProps) {
  const [loading, setLoading] = useState(false);

  async function handleAddBook() {
    try {
      setLoading(true);

      await createBook({
        title: book.title,
        author: book.author,
        publisher: book.publisher,
        publishedYear: book.publishedYear,
        pages: book.pages,
        description: book.description,
        coverImageUrl: book.coverImageUrl,
        rating: book.rating,
        tags: book.tags,
        status: BookStatus.WANT_TO_READ,
      });

      toast.success("Book added to your library.");
      onAdded();
    } catch {
      toast.error("Failed to add book.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="overflow-hidden rounded-2xl transition-shadow hover:shadow-xl">
      <div className="relative aspect-[3/4] bg-muted">
        {book.coverImageUrl ? (
          <Image
            src={book.coverImageUrl}
            alt={book.title}
            fill
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <BookOpen className="h-16 w-16 text-muted-foreground" />
          </div>
        )}
      </div>

      <CardContent className="space-y-4 p-4">
        <div>
          <h3 className="line-clamp-2 text-lg font-bold">
            {book.title}
          </h3>

          <p className="text-sm text-muted-foreground">
            {book.author}
          </p>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span>{book.pages || "-"} pages</span>

          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />

            <span>{book.rating ?? "-"}</span>
          </div>
        </div>

        <p className="line-clamp-3 text-sm text-muted-foreground">
          {book.description || "No description available."}
        </p>

        <Button
  className="w-full"
  disabled={loading || alreadyAdded}
  onClick={handleAddBook}
>
  {alreadyAdded
    ? "Already in Library"
    : loading
    ? "Adding..."
    : "Add to Library"}
</Button>
      </CardContent>
    </Card>
  );
}