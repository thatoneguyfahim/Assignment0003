import { Request, Response } from "express";
import { BorrowService } from "./borrow.service";
import { sendResponse } from "../../utils/sendResponse";
import httpStatus from "http-status";
import { catchAsync } from "../../utils/catchAsync";

const createBorrow = catchAsync(async (req: Request, res: Response) => {
  const borrow = await BorrowService.createBorrowIntoDB(req.body);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Book requested successfully",
    data: borrow,
  })
});

const getBorrows = catchAsync(async (req: Request, res: Response) => {
  const borrow = await BorrowService.getBorrowsFromDB();

    sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Book requesting successfully",
    data: borrow,
  })
});

export const borrowController = {
  createBorrow,
  getBorrows,
};
