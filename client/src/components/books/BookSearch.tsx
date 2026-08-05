"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";

import { searchBooks } from "@/services/books.service";
import { Book } from "@/types/book";

import SearchResultCard from "./SearchResultCard";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface BookSearchProps {
  onManual: () => void;
}

export default function BookSearch({
  onManual,
}: BookSearchProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const trimmed = query.trim();

    if (trimmed.length < 2) return;

    const timer = setTimeout(async () => {
      try {
        setLoading(true);

        const response = await searchBooks(trimmed);

        setResults(response.data);
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [query]);

  const shouldSearch = query.trim().length >= 2;

  const displayResults = shouldSearch ? results : [];

  return (
    <div className="space-y-6">
      <div className="relative">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          size={18}
        />

        <Input
          placeholder="Search your library..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {loading && (
        <p className="text-sm text-muted-foreground">
          Searching...
        </p>
      )}

      {!loading &&
        shouldSearch &&
        displayResults.length === 0 && (
          <div className="rounded-xl border border-dashed p-8 text-center space-y-4">
            <p className="text-muted-foreground">
              No books found in your library.
            </p>

            <Button onClick={onManual}>
              + Add Manually
            </Button>
          </div>
        )}

      <div className="space-y-3">
        {displayResults.map((book) => (
          <SearchResultCard
            key={book._id}
            book={book}
          />
        ))}
      </div>
    </div>
  );
}