const methods = ["Card", "UPI", "Wallet"];

export default function PaymentStep({ method, setMethod, next }) {
  return (
    <div className="space-y-3">

      {methods.map((m) => (
        <div
          key={m}
          onClick={() => setMethod(m)}
          className={`p-4 rounded-2xl cursor-pointer ${
            method === m
              ? "bg-indigo-600 text-white"
              : "bg-white shadow"
          }`}
        >
          {m}
        </div>
      ))}

      <button
        onClick={next}
        className="w-full bg-black text-white py-3 rounded-xl"
      >
        Continue
      </button>
    </div>
  );
}