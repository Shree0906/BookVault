"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { getBooks } from "@/services/books.service";

import {
  CatalogBook,
  getCatalogBooks,
  searchCatalogBooks,
} from "@/services/catalog.service";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import DiscoverCard from "./DiscoverCard";

export default function DiscoverBooks() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState<CatalogBook[]>([]);
  const [libraryBooks, setLibraryBooks] =
  useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] =
    useState(1);

  useEffect(() => {
    loadBooks(page);
  }, [page]);

  async function loadBooks(page: number) {
  try {
    setLoading(true);

    const [catalog, library] = await Promise.all([
      getCatalogBooks(page),
      getBooks(),
    ]);

    setBooks(catalog.data);
    setTotalPages(catalog.totalPages);

    setLibraryBooks(
      library.data.map((book) =>
        `${book.title}-${book.author}`.toLowerCase()
      )
    );
  } finally {
    setLoading(false);
  }
}

  async function handleSearch() {
    if (!query.trim()) {
      loadBooks(page);
      return;
    }

    try {
      setLoading(true);

      const response =
        await searchCatalogBooks(query);

      setBooks(response.data);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-8">

      <div className="flex gap-3">

        <Input
          placeholder="Search catalogue..."
          value={query}
          onChange={(e) =>
            setQuery(e.target.value)
          }
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSearch();
            }
          }}
        />

        <Button onClick={handleSearch}>
          <Search className="mr-2 h-4 w-4" />
          Search
        </Button>

      </div>

      {loading && (
        <p>Loading catalogue...</p>
      )}

      {!loading &&
        books.length === 0 && (
          <p>No books found.</p>
        )}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">

        {books.map((book) => (
          <DiscoverCard
  key={book._id}
  book={book}
  alreadyAdded={libraryBooks.includes(
    `${book.title}-${book.author}`.toLowerCase()
  )}
  onAdded={() =>
    setLibraryBooks((prev) => [
      ...prev,
      `${book.title}-${book.author}`.toLowerCase(),
    ])
  }
/>
        ))}

      </div>

      {!query && (
        <div className="flex items-center justify-center gap-4 pt-4">

          <Button
            variant="outline"
            disabled={page === 1}
            onClick={() =>
              setPage((prev) => prev - 1)
            }
          >
            Previous
          </Button>

          <span className="text-sm">
            Page {page} of {totalPages}
          </span>

          <Button
            variant="outline"
            disabled={page === totalPages}
            onClick={() => {
    setPage(page + 1);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }}
          >

           
            Next
          </Button>

        </div>
      )}

    </div>
  );
}