import { motion } from "framer-motion";

export default function CardCarousel({
  cards,
  activeCard,
  setActiveCard,
}) {
  return (
    <div className="flex gap-3 overflow-x-auto pb-1 no-scrollbar">

      {cards.map((card) => (
        <div
          key={card.id}
          onClick={() => setActiveCard(card)}
          className={`min-w-[150px] p-4 rounded-2xl cursor-pointer transition ${
            activeCard.id === card.id
              ? "bg-indigo-600 text-white shadow-md scale-105"
              : "bg-white shadow-sm"
          }`}
        >
          <p className="text-xs">{card.name}</p>

          <p className="font-semibold mt-1">
            **** {card.number}
          </p>

          <p className="text-xs mt-2 opacity-70">
            ₹{card.balance}
          </p>
        </div>
      ))}

    </div>
  );
}