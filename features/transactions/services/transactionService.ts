import axiosInstance from "@/lib/axios";
import type { Transaction } from "@/features/transactions/types";

interface TransactionsData {
  transactions: Transaction[];
}

/**
 * Fetches transactions from the local Next.js API route.
 */
export async function fetchTransactions(): Promise<Transaction[]> {
  const response = await axiosInstance.get<TransactionsData>("/transactions");
  return response.data.transactions;
}
