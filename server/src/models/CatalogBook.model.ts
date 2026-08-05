import { Document, Model, Schema, model, models } from "mongoose";

export interface ICatalogBook extends Document {
  title: string;
  author: string;
  publisher: string;
  publishedYear: number;
  pages: number;
  description: string;
  coverImageUrl: string;
  rating: number | null;
  tags: string[];
}

const catalogBookSchema = new Schema<ICatalogBook>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    author: {
      type: String,
      required: true,
      trim: true,
    },

    publisher: {
      type: String,
      default: "",
    },

    publishedYear: {
      type: Number,
      default: 0,
    },

    pages: {
      type: Number,
      default: 0,
    },

    description: {
      type: String,
      default: "",
    },

    coverImageUrl: {
      type: String,
      default: "",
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
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

catalogBookSchema.index({
  title: "text",
  author: "text",
});

const CatalogBook: Model<ICatalogBook> =
  models.CatalogBook ||
  model<ICatalogBook>(
    "CatalogBook",
    catalogBookSchema
  );

export default CatalogBook;