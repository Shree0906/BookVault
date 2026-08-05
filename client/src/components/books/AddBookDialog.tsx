"use client";

import { useState } from "react";

import ManualBookForm from "./ManualBookForm";
import BookSearch from "./BookSearch";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface AddBookDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function AddBookDialog({
  open,
  onOpenChange,
}: AddBookDialogProps) {
  const [manualMode, setManualMode] = useState(false);

  function handleSuccess() {
    setManualMode(false);
    onOpenChange(false);

    // Temporary refresh
    window.location.reload();
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        onOpenChange(value);

        if (!value) {
          setManualMode(false);
        }
      }}
    >
      <DialogContent className="sm:max-w-3xl">

        <DialogHeader>

          <DialogTitle>
            📚 Add Book
          </DialogTitle>

          <DialogDescription>
            Search your library first. If you cannot
            find your book, add it manually.
          </DialogDescription>

        </DialogHeader>

        {!manualMode ? (
          <BookSearch
            onManual={() => setManualMode(true)}
          />
        ) : (
          <ManualBookForm
            onSuccess={handleSuccess}
          />
        )}

      </DialogContent>
    </Dialog>
  );
}