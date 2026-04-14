import { useState } from "react";
import AmountStep from "../components/AmountStep";
import RecipientStep from "../components/RecipientStep";
import PaymentStep from "../components/PaymentStep";
import ConfirmStep from "../components/ConfirmStep";
import SuccessStep from "../components/SuccessStep";

export default function SendMoney({ setScreen, activeCard, setCards }) {
  const [step, setStep] = useState(1);
  const [amount, setAmount] = useState("");
  const [recipient, setRecipient] = useState(null);
  const [method, setMethod] = useState("Card");

  // 🔥 PAYMENT LOGIC (MAIN FIX)
  const handleConfirm = () => {
    const amountNum = Number(amount);

    if (!amountNum || !recipient) return;

    setCards((prev) =>
      prev.map((card) => {
        if (card.id === activeCard.id) {
          return {
            ...card,
            balance: card.balance - amountNum,
            transactions: [
              {
                title: `Sent to ${recipient}`,
                amount: -amountNum,
                category: "Transfer",
              },
              ...card.transactions,
            ],
          };
        }
        return card;
      })
    );

    setStep(5); // move to success
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex justify-center p-4">
      <div className="w-full max-w-sm space-y-6">

        <h1 className="text-xl font-semibold">Send Money</h1>

        {/* STEP 1 */}
        {step === 1 && (
          <AmountStep
            amount={amount}
            setAmount={setAmount}
            next={() => setStep(2)}
          />
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <RecipientStep
            setRecipient={setRecipient}
            next={() => setStep(3)}
          />
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <PaymentStep
            method={method}
            setMethod={setMethod}
            next={() => setStep(4)}
          />
        )}

        {/* STEP 4 (UPDATED) */}
        {step === 4 && (
          <ConfirmStep
            amount={amount}
            recipient={recipient}
            method={method}
            confirm={handleConfirm} // 🔥 FIXED
          />
        )}

        {/* STEP 5 */}
        {step === 5 && (
          <SuccessStep back={() => setScreen("home")} />
        )}
      </div>
    </div>
  );
}