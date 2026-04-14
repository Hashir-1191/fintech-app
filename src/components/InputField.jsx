export default function InputField({
  label,
  type,
  value,
  onChange,
  error,
}) {
  return (
    <div className="space-y-1">

      <p className="text-xs text-gray-500">{label}</p>

      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full p-3 rounded-xl border outline-none transition ${
          error
            ? "border-red-500 bg-red-50"
            : "border-gray-200 focus:border-indigo-500"
        }`}
      />

      {error && (
        <p className="text-xs text-red-500">{error}</p>
      )}
    </div>
  );
}