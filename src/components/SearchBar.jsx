import { Search } from "lucide-react";

export default function SearchBar({ value, onChange }) {
  return (
    <div className="flex items-center gap-2 bg-white p-3 rounded-xl shadow-sm">

      <Search size={16} className="text-gray-400" />

      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search transactions"
        className="outline-none text-sm w-full"
      />
    </div>
  );
}