export default function BudgetCard({ transactions }) {
  const budget = 20000;

  const spent = transactions
    .filter((t) => t.amount < 0)
    .reduce((a, b) => a + Math.abs(b.amount), 0);

  const percent = Math.min((spent / budget) * 100, 100);

  return (
    <div className="bg-white p-4 rounded-2xl shadow-sm">
      <p className="text-sm text-gray-500">Monthly Budget</p>

      <h2 className="text-xl font-semibold mt-1">
        ₹{spent} / ₹{budget}
      </h2>

      <div className="mt-3 h-2 bg-gray-200 rounded-full">
        <div
          className="h-full bg-indigo-600 rounded-full"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}