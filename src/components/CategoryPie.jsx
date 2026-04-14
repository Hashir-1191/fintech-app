import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#6366F1", "#22C55E", "#F59E0B", "#EF4444"];

export default function CategoryPie({ transactions }) {
  const categoryMap = {};

  transactions.forEach((t) => {
    if (t.amount < 0) {
      categoryMap[t.category] =
        (categoryMap[t.category] || 0) + Math.abs(t.amount);
    }
  });

  const data = Object.keys(categoryMap).map((key) => ({
    name: key,
    value: categoryMap[key],
  }));

  return (
    <div className="bg-white p-4 rounded-2xl shadow-sm">
      <p className="text-sm text-gray-500 mb-2">Categories</p>

      <div className="h-40">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" outerRadius={60}>
              {data.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}