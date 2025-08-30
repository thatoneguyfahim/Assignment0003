import { model, Schema } from "mongoose";
import { IBook } from "./book.interface";

const bookSchema = new Schema<IBook>(
  {
    name: { type: String, trim: true, required: true },
    author: { type: String, trim: true, required: true },
    isbn: { type: String, trim: true, required: true },
    copies: { type: Number, min: 0, required: true },
    genre: { type: String, enum: ["Fiction" , "Non_Fiction", "Science" , "History" , "Biography" , "Fantasy"], required: true },
  },
  { timestamps: true }
);

const Book = model<IBook>("Books", bookSchema);
export default Book;
