"use client";

import { useEffect, useState } from "react";

import AddBookDialog from "@/components/books/AddBookDialog";
import BookGrid from "@/components/books/BookGrid";
import FloatingAddButton from "@/components/layout/FloatingAddButton";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { getBooks } from "@/services/books.service";

import { Book, BookStatus } from "@/types/book";

export default function BooksPage() {
  const [open, setOpen] = useState(false);

  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [status, setStatus] = useState("");

  async function loadBooks() {
    try {
      setLoading(true);

      const response = await getBooks(
        status || undefined,
        undefined,
        search || undefined
      );

      setBooks(response.data);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadBooks();
  }, [search, status]);

  return (
    <>
      <div className="space-y-8">

        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

          <div>

            <h1 className="text-4xl font-bold">
              My Library
            </h1>

            <p className="text-muted-foreground">
              Manage your personal collection.
            </p>

          </div>

          <Button
            onClick={() => setOpen(true)}
            className="hidden lg:flex"
          >
            Add Book
          </Button>

        </div>

        <div className="flex flex-col gap-4 md:flex-row">

          <Input
            placeholder="Search by title or author..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

          <select
            value={status}
            onChange={(e) =>
              setStatus(e.target.value)
            }
            className="rounded-md border border-border bg-background px-3"
          >
            <option value="">
              All Status
            </option>

            <option value={BookStatus.WANT_TO_READ}>
              Want To Read
            </option>

            <option value={BookStatus.READING}>
              Reading
            </option>

            <option value={BookStatus.COMPLETED}>
              Completed
            </option>

          </select>

        </div>

        <BookGrid
          books={books}
          loading={loading}
        />

      </div>

      <FloatingAddButton
        onClick={() => setOpen(true)}
      />

      <AddBookDialog
  open={open}
  onOpenChange={(value) => {
    setOpen(value);

    if (!value) {
      loadBooks();
    }
  }}
/>

    </>
  );
}