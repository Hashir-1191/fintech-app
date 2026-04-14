const users = ["Rahul", "Amit", "Priya"];

export default function RecipientStep({ setRecipient, next }) {
  return (
    <div className="space-y-3">

      {users.map((u) => (
        <div
          key={u}
          onClick={() => {
            setRecipient(u);
            next();
          }}
          className="p-4 bg-white rounded-2xl shadow cursor-pointer"
        >
          {u}
        </div>
      ))}
    </div>
  );
}