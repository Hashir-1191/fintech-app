import FreezeToggle from "./FreezeToggle";

export default function CardItem({
  card,
  active,
  onClick,
  toggleFreeze,
}) {
  return (
    <div
      onClick={onClick}
      className={`p-5 rounded-3xl cursor-pointer shadow-lg text-white ${
        active
          ? "bg-gradient-to-br from-indigo-600 to-blue-500"
          : "bg-gray-400"
      }`}
    >
      <div className="flex justify-between">
        <p>{card.name}</p>
        <FreezeToggle frozen={card.frozen} />
      </div>

      <p className="mt-4 tracking-widest">
        {card.number}
      </p>

      <div className="flex justify-between mt-4 text-sm">
        <span>{card.holder}</span>
        <span>{card.expiry}</span>
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          toggleFreeze();
        }}
        className="mt-4 text-xs underline"
      >
        {card.frozen ? "Unfreeze Card" : "Freeze Card"}
      </button>
    </div>
  );
}