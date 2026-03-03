import { clsx } from "@/lib/utils";
import type { TransactionStatus } from "@/features/transactions/types";

interface StatusBadgeProps {
  status: TransactionStatus;
}

const statusConfig: Record<
  TransactionStatus,
  { label: string; className: string }
> = {
  success: {
    label: "Success",
    className: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20",
  },
  pending: {
    label: "Pending",
    className: "bg-amber-50 text-amber-700 ring-1 ring-amber-600/20",
  },
  failed: {
    label: "Failed",
    className: "bg-red-50 text-red-700 ring-1 ring-red-600/20",
  },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const { label, className } = statusConfig[status];
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        className,
      )}
    >
      <span
        className={clsx(
          "mr-1.5 h-1.5 w-1.5 rounded-full",
          status === "success" && "bg-emerald-500",
          status === "pending" && "bg-amber-500",
          status === "failed" && "bg-red-500",
        )}
      />
      {label}
    </span>
  );
}
