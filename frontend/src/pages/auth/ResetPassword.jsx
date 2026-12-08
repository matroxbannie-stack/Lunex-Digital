import { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Lock,
  Eye,
  EyeOff,
  Loader2,
  ArrowRight,
  RotateCcw,
  CheckCircle2,
} from "lucide-react";
import toast from "react-hot-toast";

import AuthLayout from "../../components/AuthLayout";
import OtpInput from "../../components/OtpInput";
import { userApi } from "../../api/axios";
import { useUserAuth } from "../../context/UserAuthContext";

export default function ResetPassword() {
  const navigate = useNavigate();
  const location = useLocation();
  const { setSession } = useUserAuth();
  const email = location.state?.email;

  const [step, setStep] = useState(1); // 1: OTP, 2: new password, 3: done
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [timer, setTimer] = useState(60);

  useEffect(() => {
    if (!email) navigate("/forgot-password");
  }, [email, navigate]);

  useEffect(() => {
    if (timer <= 0 || step !== 1) return;
    const id = setTimeout(() => setTimer((t) => t - 1), 1000);
    return () => clearTimeout(id);
  }, [timer, step]);

  // Step 1 -> verify OTP
  const verifyOtp = async (code) => {
    const finalCode = code || otp;
    if (finalCode.length !== 6) {
      toast.error("Please enter the 6-digit code");
      return;
    }
    setLoading(true);
    try {
      await userApi.post("/users/verify-reset-otp", { email, otp: finalCode });
      toast.success("Code verified!");
      setStep(2);
    } catch (err) {
      toast.error(err.response?.data?.message || "Invalid or expired code");
    } finally {
      setLoading(false);
    }
  };

  // Step 2 -> set new password
  const resetPassword = async (e) => {
    e.preventDefault();
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    setLoading(true);
    try {
      const res = await userApi.post("/users/reset-password", {
        email,
        otp,
        password,
      });
      setSession(res.data);
      setStep(3);
      toast.success("Password reset successfully!");
      setTimeout(() => navigate("/profile"), 1800);
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not reset password");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setResending(true);
    try {
      await userApi.post("/users/forgot-password", { email });
      toast.success("A new code has been sent!");
      setTimer(60);
      setOtp("");
    } catch {
      toast.error("Could not resend code");
    } finally {
      setResending(false);
    }
  };

  const titles = {
    1: "Enter reset code",
    2: "Set new password",
    3: "All done!",
  };
  const subtitles = {
    1: email ? (
      <>
        Code sent to <span className="text-primary-300 font-medium">{email}</span>
      </>
    ) : (
      "Enter the code we sent you"
    ),
    2: "Choose a strong new password for your account.",
    3: "Your password has been updated.",
  };

  return (
    <AuthLayout title={titles[step]} subtitle={subtitles[step]}>
      <AnimatePresence mode="wait">
        {/* STEP 1: OTP */}
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <div className="flex justify-center mb-7">
              <div className="w-16 h-16 grid place-items-center rounded-2xl bg-gradient-to-br from-primary-600/20 to-accent-500/20 border border-white/10">
                <ShieldCheck className="w-8 h-8 text-accent-400" />
              </div>
            </div>

            <div className="mb-7">
              <OtpInput value={otp} onChange={setOtp} onComplete={verifyOtp} />
            </div>

            <button
              onClick={() => verifyOtp()}
              disabled={loading}
              className="btn-primary w-full group disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" /> Verifying...
                </>
              ) : (
                <>
                  Verify Code
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>

            <div className="text-center mt-6">
              {timer > 0 ? (
                <p className="text-slate-500 text-sm">
                  Resend code in <span className="text-slate-300">{timer}s</span>
                </p>
              ) : (
                <button
                  onClick={handleResend}
                  disabled={resending}
                  className="inline-flex items-center gap-2 text-primary-300 hover:text-primary-200 text-sm font-medium transition disabled:opacity-60"
                >
                  <RotateCcw size={15} className={resending ? "animate-spin" : ""} />
                  Resend code
                </button>
              )}
            </div>
          </motion.div>
        )}

        {/* STEP 2: New password */}
        {step === 2 && (
          <motion.form
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            onSubmit={resetPassword}
            className="space-y-5"
          >
            <div className="flex justify-center mb-3">
              <div className="w-16 h-16 grid place-items-center rounded-2xl bg-gradient-to-br from-primary-600/20 to-accent-500/20 border border-white/10">
                <Lock className="w-8 h-8 text-accent-400" />
              </div>
            </div>

            <div>
              <label className="input-label">New Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min. 6 characters"
                  className="input pl-11 pr-11"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition"
                >
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full group disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" /> Updating...
                </>
              ) : (
                <>
                  Reset Password
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </motion.form>
        )}

        {/* STEP 3: Success */}
        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-6"
          >
            <div className="w-20 h-20 mx-auto mb-6 grid place-items-center rounded-full bg-gradient-to-br from-green-500/20 to-accent-500/20 border border-green-500/30">
              <CheckCircle2 className="w-10 h-10 text-green-400" />
            </div>
            <p className="text-slate-300 mb-2">Redirecting you to your dashboard...</p>
            <Loader2 className="w-5 h-5 animate-spin text-primary-400 mx-auto" />
          </motion.div>
        )}
      </AnimatePresence>

      {step !== 3 && (
        <Link
          to="/login"
          className="flex items-center justify-center gap-2 text-slate-400 hover:text-white text-sm mt-6 transition"
        >
          Back to login
        </Link>
      )}
    </AuthLayout>
  );
}
