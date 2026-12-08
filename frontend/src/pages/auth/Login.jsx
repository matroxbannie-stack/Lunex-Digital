import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, Loader2, ArrowRight } from "lucide-react";
import toast from "react-hot-toast";

import AuthLayout from "../../components/AuthLayout";
import GoogleButton from "../../components/GoogleButton";
import { userApi } from "../../api/axios";
import { useUserAuth } from "../../context/UserAuthContext";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { setSession } = useUserAuth();
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });

  const redirectTo = location.state?.from || "/profile";

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await userApi.post("/users/login", form);
      setSession(res.data);
      toast.success(res.data.message || "Welcome back!");
      // Role-based redirect: admins go to the admin panel
      if (res.data.user?.role === "admin") {
        navigate("/admin");
      } else {
        navigate(redirectTo);
      }
    } catch (err) {
      const data = err.response?.data;
      if (data?.needsVerification) {
        toast(data.message, { icon: "📧" });
        navigate("/verify-email", { state: { email: data.email } });
      } else {
        toast.error(data?.message || "Login failed. Try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to continue to Lunex Digital."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="input-label">Email</label>
          <div className="relative">
            <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="input pl-11"
              required
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm text-slate-400">Password</label>
            <Link
              to="/forgot-password"
              className="text-xs text-primary-300 hover:text-primary-200 transition"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type={showPass ? "text" : "password"}
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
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
              <Loader2 size={18} className="animate-spin" /> Signing in...
            </>
          ) : (
            <>
              Sign In
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </form>

      <div className="flex items-center gap-4 my-6">
        <div className="flex-1 h-px bg-white/10" />
        <span className="text-slate-500 text-xs">OR</span>
        <div className="flex-1 h-px bg-white/10" />
      </div>

      <GoogleButton redirectTo={redirectTo} />

      <p className="text-center text-slate-400 text-sm mt-6">
        Don't have an account?{" "}
        <Link to="/signup" className="text-primary-300 hover:text-primary-200 font-medium transition">
          Sign up
        </Link>
      </p>
    </AuthLayout>
  );
}
