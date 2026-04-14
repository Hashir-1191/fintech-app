import {
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function SpendingChart({ transactions }) {
  const data = transactions
    .filter((t) => t.amount < 0)
    .map((t, i) => ({
      name: t.title,
      value: Math.abs(t.amount),
    }));

  return (
    <div className="bg-white p-4 rounded-2xl shadow-sm">
      <p className="text-sm text-gray-500 mb-2">Spending</p>

      <div className="h-40">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="name" hide />
            <Tooltip />
            <Bar dataKey="value" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}