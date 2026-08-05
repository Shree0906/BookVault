import dotenv from "dotenv";
import mongoose from "mongoose";
import fs from "fs";
import path from "path";

import CatalogBook from "../models/CatalogBook.model";

dotenv.config();

async function seedCatalog() {
  try {
    await mongoose.connect(process.env.MONGO_URI as string);

    console.log("Connected to MongoDB");

    const filePath = path.join(
      __dirname,
      "../data/catalogBooks.json"
    );

    const books = JSON.parse(
      fs.readFileSync(filePath, "utf-8")
    );

    await CatalogBook.deleteMany({});

    console.log("Existing catalog cleared.");

    await CatalogBook.insertMany(books);

    console.log(
      `${books.length} books inserted successfully.`
    );

    process.exit(0);
  } catch (error) {
    console.error(error);

    process.exit(1);
  }
}

seedCatalog();