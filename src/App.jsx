import { useState } from "react";

// Pages
import Onboarding from "./pages/Onboarding";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import Cards from "./pages/Cards";
import Transactions from "./pages/Transactions";
import SendMoney from "./pages/SendMoney";
import Analytics from "./pages/Analytics";
import Profile from "./pages/Profile"; // ✅ ADDED

export default function App() {
  const [screen, setScreen] = useState("onboarding");

  // 🔥 USER STATE (ADDED)
  const [user, setUser] = useState({
    name: "Hashir",
    email: "hashir@email.com",
  });

  // 🔥 GLOBAL STATE (UNCHANGED)
  const [cards, setCards] = useState([
    {
      id: 1,
      name: "VISA",
      number: "1234",
      balance: 20000,
      transactions: [
        { title: "Starbucks", amount: -250, category: "Food" },
        { title: "Uber", amount: -300, category: "Travel" },
        { title: "Amazon", amount: -1200, category: "Shopping" },
        { title: "Salary", amount: 20000, category: "Income" },
      ],
    },
    {
      id: 2,
      name: "Mastercard",
      number: "5678",
      balance: 15000,
      transactions: [
        { title: "Zomato", amount: -450, category: "Food" },
        { title: "Fuel", amount: -800, category: "Travel" },
      ],
    },
  ]);

  const [activeCardId, setActiveCardId] = useState(1);

  const activeCard = cards.find((c) => c.id === activeCardId);

  return (
    <div className="min-h-screen bg-[#F4F6FA] flex items-center justify-center">

      {/* APP CONTAINER */}
      <div className="w-[375px] h-[720px] bg-white rounded-[32px] shadow-xl overflow-hidden relative">

        {/* ---------- SCREENS ---------- */}

        {screen === "onboarding" && (
          <Onboarding setScreen={setScreen} />
        )}

        {screen === "auth" && (
          <Auth setScreen={setScreen} />
        )}

        {screen === "home" && (
          <Dashboard
            cards={cards}
            activeCard={activeCard}
            setActiveCardId={setActiveCardId}
            setScreen={setScreen}
          />
        )}

        {screen === "cards" && (
          <Cards
            cards={cards}
            setCards={setCards}
            activeCard={activeCard}
            setActiveCardId={setActiveCardId}
          />
        )}

        {screen === "transactions" && (
          <Transactions transactions={activeCard.transactions} />
        )}

        {/* 🔥 ANALYTICS */}
        {screen === "analytics" && (
          <Analytics transactions={activeCard.transactions} />
        )}

        {screen === "send" && (
          <SendMoney
            setScreen={setScreen}
            activeCard={activeCard}
            setCards={setCards}
          />
        )}

        {/* 🔥 PROFILE (ADDED) */}
        {screen === "profile" && (
          <Profile
            setScreen={setScreen}
            user={user}
            setUser={setUser}
          />
        )}

        {/* ---------- BOTTOM NAV ---------- */}
        {["home", "cards", "transactions", "analytics", "send", "profile"].includes(screen) && (
          <BottomNav current={screen} setScreen={setScreen} />
        )}
      </div>
    </div>
  );
}

// ---------- NAV ----------
function BottomNav({ current, setScreen }) {
  return (
    <div className="absolute bottom-0 left-0 right-0 bg-white border-t flex justify-around items-center py-3">

      {/* HOME */}
      <button
        onClick={() => setScreen("home")}
        className={`flex flex-col items-center text-xs ${
          current === "home" ? "text-indigo-600 font-medium" : "text-gray-400"
        }`}
      >
        Home
      </button>

      {/* TRANSACTIONS */}
      <button
        onClick={() => setScreen("transactions")}
        className={`flex flex-col items-center text-xs ${
          current === "transactions" ? "text-indigo-600 font-medium" : "text-gray-400"
        }`}
      >
        Activity
      </button>

      {/* CENTER CTA */}
      <button
        onClick={() => setScreen("send")}
        className="bg-indigo-600 text-white px-4 py-2 rounded-full -mt-6 shadow-lg"
      >
        Pay
      </button>

      {/* ANALYTICS */}
      <button
        onClick={() => setScreen("analytics")}
        className={`flex flex-col items-center text-xs ${
          current === "analytics" ? "text-indigo-600 font-medium" : "text-gray-400"
        }`}
      >
        Insights
      </button>

      {/* CARDS */}
      <button
        onClick={() => setScreen("cards")}
        className={`flex flex-col items-center text-xs ${
          current === "cards" ? "text-indigo-600 font-medium" : "text-gray-400"
        }`}
      >
        Cards
      </button>

      {/* 🔥 PROFILE (ADDED CLEANLY) */}
      <button
        onClick={() => setScreen("profile")}
        className={`flex flex-col items-center text-xs ${
          current === "profile" ? "text-indigo-600 font-medium" : "text-gray-400"
        }`}
      >
        Profile
      </button>

    </div>
  );
}