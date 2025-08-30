import { model, Schema } from "mongoose";
import { IBorrow, IBorrowMethods, IBorrowModel } from "./borrow.interface";
import Book from "../book/book.model";
import AppError from "../../error/AppError";
import httpStatus from "http-status";

const borrowAddressSchema = new Schema({
  zipcode: String,
  state: String,
  country: String,
  street: String,
});

const borrowSchema = new Schema<IBorrow, IBorrowModel, IBorrowMethods>({
  user: { type: Schema.Types.ObjectId, ref: "user", required: true },
  book: { type: Schema.Types.ObjectId, ref: "book", required: true },
  quantity: { type: Number, min: 0, required: true },
  address: { type: borrowAddressSchema, required: true },
  status: { type: String, required: true },
});

borrowSchema.pre("save", async function () {
  const book = await Book.findById(this.book);
  if (!book) throw new AppError(httpStatus.NOT_FOUND, "Book not found");

});


borrowSchema.static("checkStock", async function checkStock(id, quantity) {
  const product = await Book.findById(id);
  if (!product) throw new AppError(httpStatus.NOT_FOUND, "Product not found");

  if (product.copies < quantity) {
    throw new AppError(httpStatus.BAD_REQUEST, "Insufficient copies");
  }

  return true;
});

borrowSchema.method("checkStock", async function checkStock() {
  const borrow = this as IBorrow;

  const product = await Book.findById(borrow.book);
  if (!product) throw new AppError(httpStatus.NOT_FOUND, "Product not found");

  if (product.copies < borrow.quantity) {
    throw new AppError(httpStatus.BAD_REQUEST, "Insufficient copies");
  }

  return true;
});

const Borrow = model<IBorrow, IBorrowModel>("Borrow", borrowSchema);
export default Borrow;
