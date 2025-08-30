import { Response } from 'express';
import { IBook } from './book.interface';
import Book from './book.model';

const createBookIntoDB = async (payload: IBook) => {
  const data = await Book.create(payload);
  return data;
};

const getBooksFromDB = async (res: Response) => {
  const { results, meta } = res.locals.data;
  return {
    results,
    meta,
  };
};

const updateBookIntoDB = async (payload: string, update: IBook) => {
  const data = await Book.findByIdAndUpdate(payload, update, {
    new: true,
    runValidators: true,
  });
  return data;
};

const deleteBookIntoDB = async (payload: string) => {
  const data = await Book.findByIdAndDelete(payload);
  return data;
};

const getBookByIdFromDB = async (payload: string) => {
  const data = await Book.findById(payload);
  return data;
};

export const BookService = {
  createBookIntoDB,
  getBooksFromDB,
  updateBookIntoDB,
  deleteBookIntoDB,
  getBookByIdFromDB,

};
