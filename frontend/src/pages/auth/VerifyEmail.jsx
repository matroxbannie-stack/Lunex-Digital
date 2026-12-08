import { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { MailCheck, Loader2, ArrowRight, RotateCcw } from "lucide-react";
import toast from "react-hot-toast";

import AuthLayout from "../../components/AuthLayout";
import OtpInput from "../../components/OtpInput";
import { userApi } from "../../api/axios";
import { useUserAuth } from "../../context/UserAuthContext";

export default function VerifyEmail() {
  const navigate = useNavigate();
  const location = useLocation();
  const { setSession } = useUserAuth();
  const email = location.state?.email;

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [timer, setTimer] = useState(60);

  // No email in state -> go back to signup
  useEffect(() => {
    if (!email) navigate("/signup");
  }, [email, navigate]);

  // Resend countdown
  useEffect(() => {
    if (timer <= 0) return;
    const id = setTimeout(() => setTimer((t) => t - 1), 1000);
    return () => clearTimeout(id);
  }, [timer]);

  const submitOtp = async (code) => {
    const finalCode = code || otp;
    if (finalCode.length !== 6) {
      toast.error("Please enter the 6-digit code");
      return;
    }
    setLoading(true);
    try {
      const res = await userApi.post("/users/verify-email", {
        email,
        otp: finalCode,
      });
      setSession(res.data);
      toast.success("Email verified! 🎉");
      navigate("/profile");
    } catch (err) {
      toast.error(err.response?.data?.message || "Invalid or expired code");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setResending(true);
    try {
      await userApi.post("/users/resend-otp", { email });
      toast.success("A new code has been sent!");
      setTimer(60);
      setOtp("");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not resend code");
    } finally {
      setResending(false);
    }
  };

  return (
    <AuthLayout
      title="Verify your email"
      subtitle={
        email ? (
          <>
            We sent a 6-digit code to{" "}
            <span className="text-primary-300 font-medium">{email}</span>
          </>
        ) : (
          "Enter the code we sent you"
        )
      }
    >
      <div className="flex justify-center mb-7">
        <div className="w-16 h-16 grid place-items-center rounded-2xl bg-gradient-to-br from-primary-600/20 to-accent-500/20 border border-white/10">
          <MailCheck className="w-8 h-8 text-accent-400" />
        </div>
      </div>

      <div className="mb-7">
        <OtpInput value={otp} onChange={setOtp} onComplete={submitOtp} />
      </div>

      <button
        onClick={() => submitOtp()}
        disabled={loading}
        className="btn-primary w-full group disabled:opacity-60"
      >
        {loading ? (
          <>
            <Loader2 size={18} className="animate-spin" /> Verifying...
          </>
        ) : (
          <>
            Verify Email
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

      <p className="text-center text-slate-500 text-xs mt-6">
        Wrong email?{" "}
        <Link to="/signup" className="text-primary-300 hover:text-primary-200 transition">
          Go back
        </Link>
      </p>
    </AuthLayout>
  );
}
