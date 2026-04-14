export default function TransactionsList({ transactions }) {
  return (
    <div className="space-y-3 pb-24">

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h3 className="text-sm font-semibold">
          Recent Transactions
        </h3>

        {/* OPTIONAL: View All */}
        {/* You can pass setScreen if needed */}
        {/* <button className="text-indigo-600 text-xs">View All →</button> */}
      </div>

      {/* LIST */}
      <div className="space-y-3">
        {transactions.map((t, i) => (
          <div
            key={i}
            className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm hover:shadow-md transition"
          >
            {/* LEFT */}
            <div>
              <p className="text-sm font-medium">{t.title}</p>
              <p className="text-xs text-gray-400">
                {t.category || "General"}
              </p>
            </div>

            {/* RIGHT */}
            <span
              className={`text-sm font-semibold ${
                t.amount > 0
                  ? "text-green-500"
                  : "text-red-500"
              }`}
            >
              ₹{Math.abs(t.amount)}
            </span>
          </div>
        ))}
      </div>

    </div>
  );
}