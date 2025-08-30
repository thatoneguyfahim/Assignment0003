import { Router } from 'express';
import { borrowController } from './borrow.controller';
import { auth } from '../../middleware/auth';
import { UserRole } from '../user/user.constrain';

const borrowRoute = Router();

borrowRoute.post(
  '/',
  auth(Object.values(UserRole)),
  borrowController.createBorrow
);
borrowRoute.get('/', auth(Object.values(UserRole)), borrowController.getBorrows);

export default borrowRoute;
