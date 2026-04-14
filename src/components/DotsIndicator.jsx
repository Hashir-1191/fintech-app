export default function DotsIndicator({ total, current }) {
  return (
    <div className="flex justify-center gap-2">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className={`h-2 rounded-full ${
            current === i ? "w-6 bg-indigo-600" : "w-2 bg-gray-300"
          }`}
        />
      ))}
    </div>
  );
}