import { Request, Response } from 'express';
import { BookService } from './book.service';
import { catchAsync } from '../../utils/catchAsync';
import { sendResponse } from '../../utils/sendResponse';

const createBook = catchAsync(async (req: Request, res: Response) => {
  const data = await BookService.createBookIntoDB(req.body);

  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: 'Book Added successfully',
    data,
  });
});

const getBooks = catchAsync(async (req: Request, res: Response) => {
  const { results, meta } = await BookService.getBooksFromDB(res);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Adding Books successfully',
    data: results,
    meta,
  });
});

const getBookById = catchAsync(async (req, res) => {
  const bookId = req.params.bookId;
  const data = await BookService.getBookByIdFromDB(bookId);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Found the Book Successfully',
    data,
  });
});

const updateBook = catchAsync(async (req, res) => {
  const bookId = req.params.bookId;
  const data = await BookService.updateBookIntoDB(bookId, req.body);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Book updated Successfully',
    data,
  });
});

const deleteBookById = catchAsync(async (req, res) => {
  const bookId = req.params.bookId;
  const data = await BookService.deleteBookIntoDB(bookId);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Book deleted Successfully',
    data,
  });
});

export const bookController = {
  createBook,
  getBooks,
  getBookById,
  updateBook,
  deleteBookById,
};
