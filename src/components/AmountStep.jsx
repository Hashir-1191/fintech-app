export default function AmountStep({ amount, setAmount, next }) {
  return (
    <div className="space-y-4">

      <input
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="Enter amount"
        className="w-full p-4 text-xl text-center border rounded-2xl"
      />

      <button
        onClick={next}
        disabled={!amount}
        className="w-full bg-indigo-600 text-white py-3 rounded-xl"
      >
        Continue
      </button>
    </div>
  );
}