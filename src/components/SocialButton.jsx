export default function SocialButton({ label }) {
  return (
    <button className="w-full border p-3 rounded-xl text-sm hover:bg-gray-50 transition">
      {label}
    </button>
  );
}