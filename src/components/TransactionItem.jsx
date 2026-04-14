import { ShoppingBag, Car, Coffee, Wallet } from "lucide-react";

const iconMap = {
  Food: <Coffee size={18} />,
  Travel: <Car size={18} />,
  Shopping: <ShoppingBag size={18} />,
  Income: <Wallet size={18} />,
};

export default function TransactionItem({ tx }) {
  return (
    <div className="flex items-center justify-between bg-white p-4 rounded-2xl shadow-sm">

      <div className="flex items-center gap-3">

        <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
          {iconMap[tx.category]}
        </div>

        <div>
          <p className="text-sm font-medium">{tx.title}</p>
          <p className="text-xs text-gray-400">
            {tx.category}
          </p>
        </div>
      </div>

      <p
        className={`text-sm font-semibold ${
          tx.amount > 0
            ? "text-green-500"
            : "text-red-500"
        }`}
      >
        ₹{tx.amount}
      </p>
    </div>
  );
}