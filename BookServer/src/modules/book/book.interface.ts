export interface IBook {
  name: string;
  author: string;
  isbn: string;
  copies: number;
  available: boolean;
 genre:  "Fiction" | "Non_Fiction"| "Science" | "History" | "Biography" |"Fantasy";
}
