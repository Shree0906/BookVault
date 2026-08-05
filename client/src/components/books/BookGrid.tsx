"use client";

import BookCard from "./BookCard";

import { Book } from "@/types/book";

interface BookGridProps {
  books: Book[];
  loading: boolean;
}

export default function BookGrid({
  books,
  loading,
}: BookGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="h-[430px] animate-pulse rounded-2xl bg-muted"
          />
        ))}
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-card p-10 text-center">
        <div className="mb-6 text-7xl">📚</div>

        <h2 className="text-3xl font-bold">
          Your library is empty
        </h2>

        <p className="mt-3 max-w-md text-muted-foreground">
          Start building your personal library by adding your first
          book.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {books.map((book) => (
        <BookCard
          key={book._id}
          book={book}
        />
      ))}
    </div>
  );
}