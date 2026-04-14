export default function BalanceCard({ card }) {
  return (
    <div className="bg-gradient-to-r from-indigo-600 to-blue-500 text-white rounded-3xl p-5 shadow-lg">

      <p className="text-xs opacity-80">Total Balance</p>

      <h2 className="text-2xl font-bold mt-1">
        ₹{card.balance}
      </h2>

      <p className="text-xs mt-2 opacity-80">
        Active card: **** {card.number}
      </p>

    </div>
  );
}