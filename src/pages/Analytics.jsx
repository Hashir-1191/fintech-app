import SpendingChart from "../components/SpendingChart";
import CategoryPie from "../components/CategoryPie";
import BudgetCard from "../components/BudgetCard";

export default function Analytics({ transactions }) {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex justify-center p-4">
      <div className="w-full max-w-sm space-y-6">

        <h1 className="text-xl font-semibold">Analytics</h1>

        <SpendingChart transactions={transactions} />

        <CategoryPie transactions={transactions} />

        <BudgetCard transactions={transactions} />

      </div>
    </div>
  );
}