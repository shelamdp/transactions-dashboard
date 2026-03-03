"use client";

import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import type {
  TransactionFilters,
  TransactionStatus,
} from "@/features/transactions/types";

interface TransactionFiltersBarProps {
  filters: TransactionFilters;
  onSearch: (value: string) => void;
  onStatusChange: (value: TransactionStatus | "all") => void;
  total: number;
  filtered: number;
}

const STATUS_OPTIONS = [
  { label: "All Statuses", value: "all" },
  { label: "Success", value: "success" },
  { label: "Pending", value: "pending" },
  { label: "Failed", value: "failed" },
];

export function TransactionFiltersBar({
  filters,
  onSearch,
  onStatusChange,
  total,
  filtered,
}: TransactionFiltersBarProps) {
  return (
    <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-end">
        <div className="w-full sm:max-w-xs">
          <Input
            label="Search by user"
            placeholder="e.g. Alice Johnson"
            value={filters.search}
            onChange={(e) => onSearch(e.target.value)}
            leftIcon={
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                />
              </svg>
            }
          />
        </div>

        <div className="w-full sm:w-44">
          <Select
            label="Filter by status"
            options={STATUS_OPTIONS}
            value={filters.status}
            onChange={(e) =>
              onStatusChange(e.target.value as TransactionStatus | "all")
            }
          />
        </div>
      </div>

      {/* Result count */}
      <p className="text-sm text-gray-500 sm:text-right">
        {filtered === total ? (
          <span>{total} transactions</span>
        ) : (
          <span>
            <span className="font-medium text-gray-700">{filtered}</span> of{" "}
            {total} match
          </span>
        )}
      </p>
    </div>
  );
}
