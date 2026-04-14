import BalanceCard from "../components/BalanceCard";
import CardCarousel from "../components/CardCarousel";
import QuickActions from "../components/QuickActions";
import TransactionsList from "../components/TransactionsList";
import AnalyticsPreview from "../components/AnalyticsPreview";

export default function Dashboard({
  cards,
  activeCard,
  setActiveCardId,
  setScreen,
}) {
  return (
    <div className="h-full overflow-y-auto px-4 pt-4 pb-24 space-y-6">
      <div className="w-full max-w-sm space-y-6">

        <h1 className="text-xl font-semibold">Dashboard</h1>

        {/* BALANCE */}
        <BalanceCard card={activeCard} />

        {/* CARD SWITCH */}
        <CardCarousel
          cards={cards}
          activeCard={activeCard}
          setActiveCard={(card) => setActiveCardId(card.id)}
        />

        {/* QUICK ACTIONS */}
        <QuickActions setScreen={setScreen} />

        {/* ANALYTICS */}
        <AnalyticsPreview transactions={activeCard.transactions} />

        {/* RECENT TRANSACTIONS */}
        <TransactionsList transactions={activeCard.transactions} />

      </div>
    </div>
  );
}