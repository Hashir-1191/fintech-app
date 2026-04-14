import { useState } from "react";
import CardItem from "../components/CardItem";
import AddCardModal from "../components/AddCardModal";
import TransactionPreview from "../components/TransactionPreview";

export default function Cards() {
  const [cards, setCards] = useState([
    {
      id: 1,
      name: "VISA",
      number: "1234 5678 9012 3456",
      expiry: "12/26",
      holder: "Hashir",
      frozen: false,
      transactions: [
        { title: "Amazon", amount: -1200 },
        { title: "Salary", amount: 20000 },
      ],
    },
  ]);

  const [activeCard, setActiveCard] = useState(cards[0]);
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex justify-center p-4">
      <div className="w-full max-w-sm space-y-6">

        <h1 className="text-xl font-semibold">My Cards</h1>

        {/* Cards List */}
        <div className="space-y-4">
          {cards.map((card) => (
            <CardItem
              key={card.id}
              card={card}
              active={activeCard.id === card.id}
              onClick={() => setActiveCard(card)}
              toggleFreeze={() => {
                setCards((prev) =>
                  prev.map((c) =>
                    c.id === card.id
                      ? { ...c, frozen: !c.frozen }
                      : c
                  )
                );
              }}
            />
          ))}
        </div>

        {/* Add Card */}
        <button
          onClick={() => setOpen(true)}
          className="w-full border-2 border-dashed py-3 rounded-xl text-gray-500"
        >
          + Add New Card
        </button>

        {/* Transactions */}
        <TransactionPreview
          transactions={activeCard.transactions}
        />

        {/* Modal */}
        {open && (
          <AddCardModal
            setCards={setCards}
            close={() => setOpen(false)}
          />
        )}
      </div>
    </div>
  );
}