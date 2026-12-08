import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function OtpInput({ length = 6, value, onChange, onComplete }) {
  const [otp, setOtp] = useState(new Array(length).fill(""));
  const inputs = useRef([]);

  // keep in sync if parent clears value
  useEffect(() => {
    if (value === "") setOtp(new Array(length).fill(""));
  }, [value, length]);

  const emit = (arr) => {
    const code = arr.join("");
    onChange?.(code);
    if (code.length === length && !arr.includes("")) onComplete?.(code);
  };

  const handleChange = (e, i) => {
    const val = e.target.value.replace(/\D/g, "");
    if (!val) return;
    const next = [...otp];
    next[i] = val[val.length - 1];
    setOtp(next);
    emit(next);
    if (i < length - 1) inputs.current[i + 1]?.focus();
  };

  const handleKeyDown = (e, i) => {
    if (e.key === "Backspace") {
      const next = [...otp];
      if (otp[i]) {
        next[i] = "";
        setOtp(next);
        emit(next);
      } else if (i > 0) {
        inputs.current[i - 1]?.focus();
        next[i - 1] = "";
        setOtp(next);
        emit(next);
      }
    }
    if (e.key === "ArrowLeft" && i > 0) inputs.current[i - 1]?.focus();
    if (e.key === "ArrowRight" && i < length - 1)
      inputs.current[i + 1]?.focus();
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, length);
    if (!pasted) return;
    const next = new Array(length).fill("");
    pasted.split("").forEach((d, idx) => (next[idx] = d));
    setOtp(next);
    emit(next);
    const focusIdx = Math.min(pasted.length, length - 1);
    inputs.current[focusIdx]?.focus();
  };

  return (
    <div className="flex justify-center gap-2 sm:gap-3" onPaste={handlePaste}>
      {otp.map((digit, i) => (
        <motion.input
          key={i}
          ref={(el) => (inputs.current[i] = el)}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={digit}
          onChange={(e) => handleChange(e, i)}
          onKeyDown={(e) => handleKeyDown(e, i)}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          className={`w-11 h-14 sm:w-12 sm:h-16 text-center text-2xl font-bold rounded-xl bg-dark-400/60 border text-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500/30 ${
            digit
              ? "border-primary-500/60 shadow-lg shadow-primary-600/20"
              : "border-white/10 focus:border-primary-500/60"
          }`}
        />
      ))}
    </div>
  );
}
