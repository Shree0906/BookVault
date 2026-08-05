"use client";

import { useCallback, useEffect, useState } from "react";

import { getBooks } from "@/services/books.service";
import { Book } from "@/types/book";

export function useBooks() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  const refreshBooks = useCallback(async () => {
    try {
      setLoading(true);

      const response = await getBooks();

      setBooks(response.data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshBooks();
  }, [refreshBooks]);

  return {
    books,
    loading,
    refreshBooks,
  };
}