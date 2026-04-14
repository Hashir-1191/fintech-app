export default function QuickActions({ setScreen }) {
  return (
    <div className="flex justify-between">

      <ActionBtn
        icon="✈️"
        label="Send"
        onClick={() => setScreen("send")}
      />

      <ActionBtn
        icon="⬇️"
        label="Request"
        onClick={() => alert("Coming soon")}
      />

      <ActionBtn
        icon="💳"
        label="Bills"
        onClick={() => alert("Coming soon")}
      />

    </div>
  );
}

function ActionBtn({ icon, label, onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center gap-2 bg-white px-4 py-3 rounded-2xl shadow-sm hover:shadow-md hover:scale-105 transition"
    >
      <span className="text-lg">{icon}</span>
      <span className="text-xs font-medium">{label}</span>
    </button>
  );
}