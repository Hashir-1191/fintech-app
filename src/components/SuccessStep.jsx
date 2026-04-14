import { motion } from "framer-motion";

export default function SuccessStep({ back }) {
  return (
    <div className="flex flex-col items-center justify-center space-y-4 mt-20">

      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center text-white text-2xl"
      >
        ✓
      </motion.div>

      <p className="font-semibold">Payment Successful</p>

      <button
        onClick={back}
        className="bg-indigo-600 text-white px-6 py-2 rounded-xl"
      >
        Back to Home
      </button>
    </div>
  );
}