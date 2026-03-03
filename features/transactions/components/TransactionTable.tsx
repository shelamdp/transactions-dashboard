import { StatusBadge } from "@/components/ui/StatusBadge";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Transaction } from "@/features/transactions/types";

interface TransactionTableProps {
  transactions: Transaction[];
}

const COLUMNS = ["ID", "User", "Amount", "Status", "Date"] as const;

export function TransactionTable({ transactions }: TransactionTableProps) {
  if (transactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-gray-400">
        <svg
          className="mb-3 h-12 w-12 opacity-40"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1}
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z"
          />
        </svg>
        <p className="text-sm font-medium">No transactions found</p>
        <p className="text-xs">Try adjusting your search or filters</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            {COLUMNS.map((col) => (
              <th
                key={col}
                scope="col"
                className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 bg-white">
          {transactions.map((tx) => (
            <tr key={tx.id} className="transition-colors hover:bg-gray-50">
              <td className="whitespace-nowrap px-6 py-4 text-xs font-mono font-medium text-gray-500">
                {tx.id}
              </td>
              <td className="whitespace-nowrap px-6 py-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-semibold text-indigo-700">
                    {tx.user.charAt(0)}
                  </div>
                  <span className="text-sm font-medium text-gray-900">
                    {tx.user}
                  </span>
                </div>
              </td>
              <td className="whitespace-nowrap px-6 py-4 text-sm font-semibold text-gray-900">
                {formatCurrency(tx.amount)}
              </td>
              <td className="whitespace-nowrap px-6 py-4">
                <StatusBadge status={tx.status} />
              </td>
              <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                {formatDate(tx.date)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
