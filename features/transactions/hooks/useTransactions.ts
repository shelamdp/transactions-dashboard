"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { fetchTransactions } from "@/features/transactions/services/transactionService";
import type {
  Transaction,
  TransactionFilters,
  PaginationState,
  TransactionStatus,
} from "@/features/transactions/types";

const PAGE_SIZE = 8;

interface UseTransactionsReturn {
  transactions: Transaction[];
  filteredTransactions: Transaction[];
  paginatedTransactions: Transaction[];
  isLoading: boolean;
  error: string | null;
  filters: TransactionFilters;
  pagination: PaginationState;
  setSearch: (value: string) => void;
  setStatusFilter: (value: TransactionStatus | "all") => void;
  setPage: (page: number) => void;
}

export function useTransactions(): UseTransactionsReturn {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<TransactionFilters>({
    search: "",
    status: "all",
  });
  const [page, setPage] = useState(1);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    setError(null);

    fetchTransactions()
      .then((data) => {
        if (!cancelled) setTransactions(data);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          const message =
            err instanceof Error ? err.message : "Failed to load transactions.";
          setError(message);
        }
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const filteredTransactions = useMemo(() => {
    return transactions.filter((t) => {
      const matchesSearch = t.user
        .toLowerCase()
        .includes(filters.search.toLowerCase());
      const matchesStatus =
        filters.status === "all" || t.status === filters.status;
      return matchesSearch && matchesStatus;
    });
  }, [transactions, filters]);

  const pagination: PaginationState = useMemo(
    () => ({
      page,
      pageSize: PAGE_SIZE,
      total: filteredTransactions.length,
    }),
    [page, filteredTransactions.length],
  );

  const paginatedTransactions = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filteredTransactions.slice(start, start + PAGE_SIZE);
  }, [filteredTransactions, page]);

  const setSearch = useCallback((value: string) => {
    setFilters((prev) => ({ ...prev, search: value }));
    setPage(1);
  }, []);

  const setStatusFilter = useCallback((value: TransactionStatus | "all") => {
    setFilters((prev) => ({ ...prev, status: value }));
    setPage(1);
  }, []);

  return {
    transactions,
    filteredTransactions,
    paginatedTransactions,
    isLoading,
    error,
    filters,
    pagination,
    setSearch,
    setStatusFilter,
    setPage,
  };
}
