"use client";

import { useTransactions } from "@/features/transactions/hooks/useTransactions";
import { TransactionTable } from "@/features/transactions/components/TransactionTable";
import { TransactionFiltersBar } from "@/features/transactions/components/TransactionFiltersBar";
import { TableSkeleton } from "@/features/transactions/components/TableSkeleton";
import { Pagination } from "@/features/transactions/components/Pagination";
import { StatsCards } from "@/features/transactions/components/StatsCards";

export default function DashboardPage() {
  const {
    transactions,
    paginatedTransactions,
    filteredTransactions,
    isLoading,
    error,
    filters,
    pagination,
    setSearch,
    setStatusFilter,
    setPage,
  } = useTransactions();

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Page heading */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Transactions</h2>
        <p className="mt-1 text-sm text-gray-500">
          Monitor, search, and filter all transactions in real time.
        </p>
      </div>

      {/* Stats summary */}
      {!isLoading && !error && <StatsCards transactions={transactions} />}

      {/* Stats skeleton */}
      {isLoading && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-24 animate-pulse rounded-xl border border-gray-200 bg-white shadow-sm"
            />
          ))}
        </div>
      )}

      {/* Main table card */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        {/* Filters */}
        <TransactionFiltersBar
          filters={filters}
          onSearch={setSearch}
          onStatusChange={setStatusFilter}
          total={transactions.length}
          filtered={filteredTransactions.length}
        />

        {/* Divider */}
        <div className="border-t border-gray-100" />

        {/* Table content */}
        {isLoading && <TableSkeleton />}

        {error && !isLoading && (
          <div className="flex flex-col items-center justify-center py-16 text-red-500">
            <svg
              className="mb-3 h-10 w-10 opacity-60"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
              />
            </svg>
            <p className="text-sm font-medium">Failed to load transactions</p>
            <p className="mt-1 text-xs text-red-400">{error}</p>
          </div>
        )}

        {!isLoading && !error && (
          <TransactionTable transactions={paginatedTransactions} />
        )}

        {/* Pagination */}
        {!isLoading && !error && (
          <div className="border-t border-gray-100">
            <Pagination pagination={pagination} onPageChange={setPage} />
          </div>
        )}
      </div>
    </div>
  );
}
