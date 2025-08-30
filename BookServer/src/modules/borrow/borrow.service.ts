import AppError from '../../error/AppError';
import { IBorrow } from './borrow.interface';
import Borrow from './borrow.model';
import Book from '../book/book.model';
import mongoose from 'mongoose';
import httpStatus from 'http-status';

const createBorrowIntoDB = async (payload: IBorrow) => {
  const session = await mongoose.startSession();

  try {
    session.startTransaction();

    const book = await Book.findById(payload.book).session(session);

    if (!book) {
      throw new AppError(httpStatus.NOT_FOUND, 'Book not found');
    }

    if (book.copies < payload.quantity) {
      throw new AppError(httpStatus.BAD_REQUEST, 'Insufficient Amount');
    }

    // Reduce the stock
    book.copies -= payload.quantity;

    await book.save({ session });

    const borrow = await Borrow.create([payload], { session });

    await session.commitTransaction();
    session.endSession();

    return borrow[0];
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw new AppError(httpStatus.BAD_REQUEST, 'Failed to Borrow');
  }
};

const getBorrowsFromDB = async () => {
  const result = await Borrow.find().populate('user').populate('book');
  return result;
};

export const BorrowService = {
  createBorrowIntoDB,
  getBorrowsFromDB,
};
