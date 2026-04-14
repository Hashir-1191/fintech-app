const tabs = ["All", "Food", "Travel", "Shopping", "Income"];

export default function FilterTabs({ active, setActive }) {
  return (
    <div className="flex gap-2 overflow-x-auto">

      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => setActive(tab)}
          className={`px-3 py-1 rounded-full text-xs whitespace-nowrap ${
            active === tab
              ? "bg-indigo-600 text-white"
              : "bg-gray-200 text-gray-600"
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}