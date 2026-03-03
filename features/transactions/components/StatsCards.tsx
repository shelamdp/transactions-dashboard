import { formatCurrency } from "@/lib/utils";
import type {
  Transaction,
  TransactionStatus,
} from "@/features/transactions/types";

interface StatsCardsProps {
  transactions: Transaction[];
}

interface StatCard {
  label: string;
  value: string;
  subtext: string;
  colorClass: string;
  iconBg: string;
  icon: React.ReactNode;
}

function countByStatus(transactions: Transaction[], status: TransactionStatus) {
  return transactions.filter((t) => t.status === status).length;
}

function sumByStatus(transactions: Transaction[], status: TransactionStatus) {
  return transactions
    .filter((t) => t.status === status)
    .reduce((acc, t) => acc + t.amount, 0);
}

export function StatsCards({ transactions }: StatsCardsProps) {
  const total = transactions.length;
  const totalVolume = transactions.reduce((a, t) => a + t.amount, 0);
  const successCount = countByStatus(transactions, "success");
  const pendingCount = countByStatus(transactions, "pending");
  const failedCount = countByStatus(transactions, "failed");
  const successVolume = sumByStatus(transactions, "success");

  const cards: StatCard[] = [
    {
      label: "Total Transactions",
      value: String(total),
      subtext: `${formatCurrency(totalVolume)} total volume`,
      colorClass: "text-indigo-700",
      iconBg: "bg-indigo-100",
      icon: (
        <svg
          className="h-5 w-5 text-indigo-600"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 010 3.75H5.625a1.875 1.875 0 010-3.75z"
          />
        </svg>
      ),
    },
    {
      label: "Successful",
      value: String(successCount),
      subtext: formatCurrency(successVolume),
      colorClass: "text-emerald-700",
      iconBg: "bg-emerald-100",
      icon: (
        <svg
          className="h-5 w-5 text-emerald-600"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
    },
    {
      label: "Pending",
      value: String(pendingCount),
      subtext: `${Math.round((pendingCount / (total || 1)) * 100)}% of total`,
      colorClass: "text-amber-700",
      iconBg: "bg-amber-100",
      icon: (
        <svg
          className="h-5 w-5 text-amber-600"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
    },
    {
      label: "Failed",
      value: String(failedCount),
      subtext: `${Math.round((failedCount / (total || 1)) * 100)}% of total`,
      colorClass: "text-red-700",
      iconBg: "bg-red-100",
      icon: (
        <svg
          className="h-5 w-5 text-red-600"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
          />
        </svg>
      ),
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">{card.label}</p>
              <p className={`mt-1 text-2xl font-bold ${card.colorClass}`}>
                {card.value}
              </p>
              <p className="mt-1 text-xs text-gray-400">{card.subtext}</p>
            </div>
            <div className={`rounded-lg p-2 ${card.iconBg}`}>{card.icon}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
