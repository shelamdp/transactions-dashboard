export function TableSkeleton() {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            {["ID", "User", "Amount", "Status", "Date"].map((col) => (
              <th
                key={col}
                className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 bg-white">
          {Array.from({ length: 8 }).map((_, i) => (
            <tr key={i} className="animate-pulse">
              <td className="px-6 py-4">
                <div className="h-3 w-20 rounded bg-gray-200" />
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-2.5">
                  <div className="h-8 w-8 rounded-full bg-gray-200" />
                  <div className="h-3 w-28 rounded bg-gray-200" />
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="h-3 w-16 rounded bg-gray-200" />
              </td>
              <td className="px-6 py-4">
                <div className="h-5 w-16 rounded-full bg-gray-200" />
              </td>
              <td className="px-6 py-4">
                <div className="h-3 w-32 rounded bg-gray-200" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
