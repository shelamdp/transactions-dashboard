export type TransactionStatus = "success" | "pending" | "failed";

export interface Transaction {
  id: string;
  user: string;
  amount: number;
  status: TransactionStatus;
  date: string;
}

export interface TransactionFilters {
  search: string;
  status: TransactionStatus | "all";
}

export interface PaginationState {
  page: number;
  pageSize: number;
  total: number;
}
