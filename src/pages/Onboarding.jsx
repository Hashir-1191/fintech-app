import { useState } from "react";
import { motion } from "framer-motion";
import OnboardingSlide from "../components/OnboardingSlide";
import DotsIndicator from "../components/DotsIndicator";

const slides = [
  {
    title: "Track Your Spending",
    description: "Understand where your money goes effortlessly.",
  },
  {
    title: "Smart Insights",
    description: "Get weekly financial insights.",
  },
  {
    title: "Reach Your Goals",
    description: "Save smarter and build habits.",
  },
];

export default function Onboarding({ setScreen }) {
  const [current, setCurrent] = useState(0);

  const next = () => {
    if (current < slides.length - 1) {
      setCurrent(current + 1);
    } else {
      // 🔥 FIX: go to AUTH, not HOME
      setScreen("auth");
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex justify-center items-center">
      <div className="w-[375px] h-[700px] bg-white rounded-[32px] shadow-lg p-6 flex flex-col justify-between">

        <h1 className="text-center font-semibold">FinTrack</h1>

        <motion.div
          key={current}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          <OnboardingSlide {...slides[current]} />
        </motion.div>

        <DotsIndicator total={slides.length} current={current} />

        <button
          onClick={next}
          className="w-full bg-indigo-600 text-white py-3 rounded-xl hover:opacity-90 transition"
        >
          {current === slides.length - 1 ? "Get Started" : "Next"}
        </button>
      </div>
    </div>
  );
}