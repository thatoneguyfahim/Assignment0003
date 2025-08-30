import { Router } from 'express';
import { bookController } from './book.controller';
import { queryBuilder } from '../../middleware/query';
import Book from './book.model';

const bookRoute = Router();

bookRoute.post('/', bookController.createBook);
bookRoute.get('/:bookId', bookController.getBookById);
bookRoute.patch('/:bookId', bookController.updateBook);
bookRoute.delete('/:bookId', bookController.deleteBookById);
bookRoute.get(
  '/',
  queryBuilder(Book, ['name', 'genre']),
  bookController.getBooks
);

export default bookRoute;
