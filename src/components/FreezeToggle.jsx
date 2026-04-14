export default function FreezeToggle({ frozen }) {
  return (
    <div
      className={`w-10 h-5 rounded-full ${
        frozen ? "bg-red-500" : "bg-green-500"
      } flex items-center px-1`}
    >
      <div className="w-4 h-4 bg-white rounded-full"></div>
    </div>
  );
}