

import { Model, Types } from "mongoose";

export interface IBorrow {
  user: Types.ObjectId;
  book: Types.ObjectId;
  quantity: number;
  status: string;
  address: {
    zipcode: string;
    state: string;
    country: string;
    street: string;
  };
}

export interface IBorrowMethods {
  checkStock(id: string): Promise<any>;
}


export interface IBorrowModel extends Model<IBorrow, {}, IBorrowMethods> {
  checkStock(id: string, quantity: number): Promise<any>;
}
