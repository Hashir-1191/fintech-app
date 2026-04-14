export default function ConfirmStep({
  amount,
  recipient,
  method,
  confirm,
}) {
  return (
    <div className="space-y-4">

      <div className="bg-white p-4 rounded-2xl shadow space-y-2">
        <p>Amount: ₹{amount}</p>
        <p>To: {recipient}</p>
        <p>Method: {method}</p>
      </div>

      <button
        onClick={confirm}
        className="w-full bg-green-500 text-white py-3 rounded-xl"
      >
        Confirm Payment
      </button>
    </div>
  );
}