//This type uses a generic (<T>).  For more information on generics see: https://www.typescriptlang.org/docs/handbook/2/generics.html
//You probably wont need this for the scope of this class :)
export type ApiResponse<T> = {
  data: T;
  errors: ApiError[];
  hasErrors: boolean;
};

export type ApiError = {
  property: string;
  message: string;
};

export type AnyObject = {
  [index: string]: any;
};

export type UserDto = {
  id: number;
  firstName: string;
  lastName: string;
  userName: string;
};

export type UserCreateDto = {
  firstName: string;
  lastName: string;
  userName: string;
  password: string;
};

export type TransactionGetDto = {
    id: number;
    userId: number;
    name: String;
    date: Date;
    amount: number;
    paymentTypeId: number;
    recurrenceTypeId: number;
    budgetId: number;
    description: String;
}

export type TransactionCreateUpdateDto = {
  name: String;
  date: Date;
  amount: number;
  paymentTypeId: number;
  recurrenceTypeId: number;
  budgetId: number;
  description: String;
}


export type BudgetGetDto = {
  id: number;
  name: String;
  budgetTypeId: number;
  startingAmount: number;
  currentAmount: number;
}

export type BudgetCreateUpdateDto = {
  name: String;
  budgetTypeId: number;
  startingAmount: number;
  currentAmount: number;
}

export type PaymentTypeGetDto = {
  id: number;
  name: String;
}

export type RecurrenceTypeGetDto = {
  id: number;
  name: String;
}

export type BudgetTypeGetDto = {
  id: number;
  name: String;
}

export type ProductGetDto = {
    id: number;
    name: String;
}
