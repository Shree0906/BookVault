"use client";

import { useState } from "react";
import { toast } from "sonner";

import { createBook } from "@/services/books.service";
import { BookStatus } from "@/types/book";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface ManualBookFormProps {
  onSuccess?: () => void;
}

export default function ManualBookForm({
  onSuccess,
}: ManualBookFormProps) {
  const [loading, setLoading] = useState(false);

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [publisher, setPublisher] = useState("");
  const [publishedYear, setPublishedYear] = useState("");
  const [pages, setPages] = useState("");
  const [description, setDescription] = useState("");
  const [coverImageUrl, setCoverImageUrl] = useState("");
  const [rating, setRating] = useState("");
  const [tags, setTags] = useState("");

  const [status, setStatus] = useState<BookStatus>(
    BookStatus.WANT_TO_READ
  );

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    console.log("FORM SUBMITTED");

    if (!title.trim() || !author.trim()) {
      console.log("Validation failed");
      toast.error("Title and Author are required.");
      return;
    }

    try {
      console.log("Calling createBook...");

      setLoading(true);

      const response = await createBook({
        title,
        author,
        publisher,
        publishedYear: Number(publishedYear),
        pages: Number(pages),
        description,
        coverImageUrl,
        rating: rating ? Number(rating) : null,
        tags: tags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),
        status,
      });

      console.log("API RESPONSE:", response);

      toast.success("Book added successfully.");

      setTitle("");
      setAuthor("");
      setPublisher("");
      setPublishedYear("");
      setPages("");
      setDescription("");
      setCoverImageUrl("");
      setRating("");
      setTags("");
      setStatus(BookStatus.WANT_TO_READ);

      onSuccess?.();
    } catch (error) {
      console.error("CREATE BOOK ERROR:", error);
      toast.error("Failed to add book.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
    >
      <Input
        placeholder="Book Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <Input
        placeholder="Author"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />

      <div className="grid grid-cols-2 gap-4">
        <Input
          placeholder="Publisher"
          value={publisher}
          onChange={(e) => setPublisher(e.target.value)}
        />

        <Input
          type="number"
          placeholder="Published Year"
          value={publishedYear}
          onChange={(e) => setPublishedYear(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Input
          type="number"
          placeholder="Pages"
          value={pages}
          onChange={(e) => setPages(e.target.value)}
        />

        <Input
          type="number"
          min="0"
          max="5"
          step="0.5"
          placeholder="Rating"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        />
      </div>

      <Input
        placeholder="Cover Image URL"
        value={coverImageUrl}
        onChange={(e) => setCoverImageUrl(e.target.value)}
      />

      <textarea
        className="min-h-28 w-full rounded-md border border-border bg-background p-3"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <Input
        placeholder="Tags (comma separated)"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
      />

      <select
        value={status}
        onChange={(e) =>
          setStatus(e.target.value as BookStatus)
        }
        className="w-full rounded-md border border-border bg-background p-3"
      >
        <option value={BookStatus.WANT_TO_READ}>
          Want to Read
        </option>

        <option value={BookStatus.READING}>
          Reading
        </option>

        <option value={BookStatus.COMPLETED}>
          Completed
        </option>
      </select>

      <Button
        type="submit"
        className="w-full"
        disabled={loading}
      >
        {loading ? "Saving..." : "Save Book"}
      </Button>
    </form>
  );
}