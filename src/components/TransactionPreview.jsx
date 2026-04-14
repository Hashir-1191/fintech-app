export default function TransactionPreview({ transactions }) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold">Transactions</h3>

      {transactions.map((t, i) => (
        <div
          key={i}
          className="flex justify-between bg-white p-3 rounded-xl shadow-sm"
        >
          <span>{t.title}</span>
          <span
            className={
              t.amount > 0 ? "text-green-500" : "text-red-500"
            }
          >
            ₹{t.amount}
          </span>
        </div>
      ))}
    </div>
  );
}