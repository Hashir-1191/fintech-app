import { useState } from "react";
import { motion } from "framer-motion";
import InputField from "../components/InputField";
import SocialButton from "../components/SocialButton";

export default function Auth({ setScreen }) {
  const [isLogin, setIsLogin] = useState(true);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // ---------- VALIDATION ----------
  const validate = () => {
    let newErrors = {};

    if (!form.email) {
      newErrors.email = "Email is required";
    } else if (!form.email.includes("@")) {
      newErrors.email = "Enter a valid email";
    }

    if (!form.password) {
      newErrors.password = "Password is required";
    } else if (form.password.length < 6) {
      newErrors.password = "Minimum 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ---------- SUBMIT ----------
  const handleSubmit = () => {
    const isValid = validate();
    if (!isValid) return;

    setLoading(true);

    // simulate API
    setTimeout(() => {
      setLoading(false);
      setScreen("home");
    }, 800);
  };

  // ---------- BUTTON STATE ----------
  const isFormValid =
    form.email.includes("@") && form.password.length >= 6;

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex justify-center items-center p-4">
      <div className="w-full max-w-sm h-[700px] bg-white rounded-[32px] shadow-lg p-6 flex flex-col justify-between">

        {/* HEADER */}
        <div>
          <h1 className="text-xl font-semibold">
            {isLogin ? "Welcome Back" : "Create Account"}
          </h1>
          <p className="text-sm text-gray-500">
            {isLogin ? "Login to continue" : "Start your journey"}
          </p>
        </div>

        {/* FORM */}
        <div className="space-y-4">

          <InputField
            label="Email"
            type="email"
            value={form.email}
            error={errors.email}
            onChange={(v) => setForm({ ...form, email: v })}
          />

          <InputField
            label="Password"
            type="password"
            value={form.password}
            error={errors.password}
            onChange={(v) => setForm({ ...form, password: v })}
          />

          {isLogin && (
            <p className="text-xs text-right text-indigo-600 cursor-pointer">
              Forgot Password?
            </p>
          )}

          {/* BUTTON */}
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={handleSubmit}
            disabled={!isFormValid || loading}
            className={`w-full py-3 rounded-xl mt-2 transition ${
              isFormValid
                ? "bg-indigo-600 text-white"
                : "bg-gray-300 text-gray-500"
            }`}
          >
            {loading
              ? "Processing..."
              : isLogin
              ? "Login"
              : "Sign Up"}
          </motion.button>
        </div>

        {/* DIVIDER */}
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <div className="flex-1 h-px bg-gray-200"></div>
          OR
          <div className="flex-1 h-px bg-gray-200"></div>
        </div>

        {/* SOCIAL LOGIN */}
        <div className="space-y-3">
          <SocialButton label="Continue with Google" />
          <SocialButton label="Continue with Apple" />
        </div>

        {/* TOGGLE */}
        <p
          onClick={() => setIsLogin(!isLogin)}
          className="text-sm text-center text-gray-500 cursor-pointer"
        >
          {isLogin
            ? "Don’t have an account? Sign Up"
            : "Already have an account? Login"}
        </p>
      </div>
    </div>
  );
}