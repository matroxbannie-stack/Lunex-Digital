import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Loader2, ArrowRight, KeyRound, ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";

import AuthLayout from "../../components/AuthLayout";
import { userApi } from "../../api/axios";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await userApi.post("/users/forgot-password", { email });
      toast.success(res.data.message);
      navigate("/reset-password", { state: { email } });
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Forgot password?"
      subtitle="No worries — enter your email and we'll send you a reset code."
    >
      <div className="flex justify-center mb-7">
        <div className="w-16 h-16 grid place-items-center rounded-2xl bg-gradient-to-br from-primary-600/20 to-accent-500/20 border border-white/10">
          <KeyRound className="w-8 h-8 text-accent-400" />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="input-label">Email Address</label>
          <div className="relative">
            <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="input pl-11"
              required
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full group disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 size={18} className="animate-spin" /> Sending code...
            </>
          ) : (
            <>
              Send Reset Code
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </form>

      <Link
        to="/login"
        className="flex items-center justify-center gap-2 text-slate-400 hover:text-white text-sm mt-6 transition"
      >
        <ArrowLeft size={16} /> Back to login
      </Link>
    </AuthLayout>
  );
}
