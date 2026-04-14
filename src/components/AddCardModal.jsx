import { useState } from "react";
import { motion } from "framer-motion";

export default function AddCardModal({ setCards, close }) {
  const [form, setForm] = useState({
    name: "",
    number: "",
    expiry: "",
    holder: "",
  });

  const addCard = () => {
    const newCard = {
      id: Date.now(),
      ...form,
      frozen: false,
      transactions: [
        { title: "Welcome Bonus", amount: 1000 },
      ],
    };

    setCards((prev) => [...prev, newCard]);
    close();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">

      {/* BACKDROP */}
      <div
        onClick={close}
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
      />

      {/* BOTTOM SHEET */}
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ duration: 0.3 }}
        className="relative w-full max-w-sm bg-white rounded-t-3xl p-6 space-y-4 shadow-2xl"
      >
        {/* HANDLE */}
        <div className="w-10 h-1.5 bg-gray-300 rounded-full mx-auto mb-2" />

        {/* TITLE */}
        <h2 className="text-lg font-semibold text-center">
          Add New Card
        </h2>

        {/* FORM */}
        <div className="space-y-3">

          <Input
            placeholder="Card Name (Visa, Mastercard)"
            onChange={(v) => setForm({ ...form, name: v })}
          />

          <Input
            placeholder="Card Number"
            onChange={(v) => setForm({ ...form, number: v })}
          />

          <div className="flex gap-3">
            <Input
              placeholder="Expiry"
              onChange={(v) => setForm({ ...form, expiry: v })}
            />
            <Input
              placeholder="CVV"
              onChange={() => {}}
            />
          </div>

          <Input
            placeholder="Card Holder Name"
            onChange={(v) => setForm({ ...form, holder: v })}
          />
        </div>

        {/* ACTIONS */}
        <div className="space-y-2 pt-2">

          <button
            onClick={addCard}
            className="w-full bg-indigo-600 text-white py-3 rounded-xl font-medium active:scale-95 transition"
          >
            Save Card
          </button>

          <button
            onClick={close}
            className="w-full text-gray-400 text-sm"
          >
            Cancel
          </button>
        </div>
      </motion.div>
    </div>
  );
}

// ---------- INPUT COMPONENT ----------
function Input({ placeholder, onChange }) {
  return (
    <input
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className="w-full p-3 rounded-xl border border-gray-200 focus:border-indigo-500 outline-none transition text-sm"
    />
  );
}