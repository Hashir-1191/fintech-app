import { useState } from "react";
import TransactionItem from "../components/TransactionItem";
import FilterTabs from "../components/FilterTabs";
import SearchBar from "../components/SearchBar";

export default function Transactions({ transactions = [] }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filtered = transactions.filter((t) => {
    const matchSearch = t.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchFilter =
      filter === "All" || t.category === filter;

    return matchSearch && matchFilter;
  });

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex justify-center p-4">
      <div className="w-full max-w-sm space-y-5">

        <h1 className="text-xl font-semibold">
          Transactions
        </h1>

        <SearchBar value={search} onChange={setSearch} />

        <FilterTabs active={filter} setActive={setFilter} />

        <div className="space-y-3">
          {filtered.length > 0 ? (
            filtered.map((t, i) => (
              <TransactionItem key={i} tx={t} />
            ))
          ) : (
            <p className="text-center text-sm text-gray-400">
              No transactions found
            </p>
          )}
        </div>
      </div>
    </div>
  );
}