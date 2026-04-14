export default function AnalyticsPreview({ transactions }) {
  const totalSpent = transactions
    .filter((t) => t.amount < 0)
    .reduce((acc, t) => acc + Math.abs(t.amount), 0);

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm">

      <p className="text-xs text-gray-400">
        Spending Overview
      </p>

      <h3 className="font-semibold mt-1">
        ₹{totalSpent}
      </h3>

      {/* MINI BAR CHART */}
      <div className="flex items-end gap-2 mt-3 h-12">
        {[6, 12, 8, 16, 14].map((h, i) => (
          <div
            key={i}
            className="bg-indigo-500 w-3 rounded-md"
            style={{ height: `${h * 2}px` }}
          />
        ))}
      </div>

    </div>
  );
}