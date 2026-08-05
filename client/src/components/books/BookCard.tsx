"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, Star, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { deleteBook, updateBook } from "@/services/books.service";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import { Book, BookStatus } from "@/types/book";

interface BookCardProps {
  book: Book;
}

export default function BookCard({
  book,
}: BookCardProps) {
  const [status, setStatus] = useState(book.status);
  const [loading, setLoading] = useState(false);

  async function handleStatusChange(
    newStatus: BookStatus
  ) {
    try {
      setLoading(true);

      await updateBook(book._id, {
        status: newStatus,
      });

      setStatus(newStatus);

      toast.success("Reading status updated.");

      window.location.reload();
    } catch {
      toast.error("Failed to update status.");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete() {
    const confirmed = window.confirm(
      `Delete "${book.title}"?`
    );

    if (!confirmed) return;

    try {
      setLoading(true);

      await deleteBook(book._id);

      toast.success("Book deleted.");

      window.location.reload();
    } catch {
      toast.error("Failed to delete book.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.2 }}
    >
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
              <BookOpen className="h-14 w-14 text-muted-foreground" />
            </div>
          )}

        </div>

        <CardContent className="space-y-4 p-4">

          <div>

            <h3 className="line-clamp-1 text-lg font-semibold">
              {book.title}
            </h3>

            <p className="line-clamp-1 text-sm text-muted-foreground">
              {book.author}
            </p>

          </div>

          <div className="flex items-center justify-between">

            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />

              <span className="text-sm">
                {book.rating ?? "-"}
              </span>

            </div>

            <span className="text-sm text-muted-foreground">
              {book.pages} pages
            </span>

          </div>

          <div className="space-y-2">

            <p className="text-xs font-medium text-muted-foreground">
              Reading Status
            </p>

            <select
              value={status}
              disabled={loading}
              onChange={(e) =>
                handleStatusChange(
                  e.target.value as BookStatus
                )
              }
              className="
                w-full
                rounded-lg
                border
                border-border
                bg-background
                p-2
                text-sm
              "
            >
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

          <div className="flex items-center justify-between">

            <Badge variant="secondary">
              {status}
            </Badge>

            <Button
              variant="destructive"
              size="sm"
              disabled={loading}
              onClick={handleDelete}
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Delete
            </Button>

          </div>

        </CardContent>

      </Card>
    </motion.div>
  );
}