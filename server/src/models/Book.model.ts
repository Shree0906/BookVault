import { Document, Model, Schema, Types, model, models } from "mongoose";

export enum BookStatus {
  WANT_TO_READ = "Want to Read",
  READING = "Reading",
  COMPLETED = "Completed",
}

export interface IBook extends Document {
  title: string;
  author: string;
  publisher: string;
  publishedYear: number;
  pages: number;
  description: string;
  coverImageUrl: string;
  rating: number | null;
  tags: string[];
  status: BookStatus;
  userId: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const bookSchema = new Schema<IBook>(
  {
    title: {
      type: String,
      required: [true, "Book title is required."],
      trim: true,
    },

    author: {
      type: String,
      required: [true, "Author name is required."],
      trim: true,
    },

    publisher: {
      type: String,
      required: [true, "Publisher is required."],
      trim: true,
    },

    publishedYear: {
      type: Number,
      required: [true, "Published year is required."],
      min: 1000,
      max: new Date().getFullYear(),
    },

    pages: {
      type: Number,
      required: [true, "Page count is required."],
      min: 1,
    },

    description: {
      type: String,
      default: "",
      trim: true,
    },

    coverImageUrl: {
      type: String,
      default: "",
      trim: true,
    },

    rating: {
      type: Number,
      default: null,
      min: 0,
      max: 5,
    },

    tags: {
      type: [String],
      default: [],
    },

    status: {
      type: String,
      enum: Object.values(BookStatus),
      default: BookStatus.WANT_TO_READ,
    },

    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
      versionKey: false,

  }
);

// Fetch all books for a user.
bookSchema.index({ userId: 1 });

// Filter books by reading status.
bookSchema.index({ userId: 1, status: 1 });

// Filter books by tags.
bookSchema.index({ userId: 1, tags: 1 });

const Book: Model<IBook> =
  models.Book || model<IBook>("Book", bookSchema);

export default Book;
