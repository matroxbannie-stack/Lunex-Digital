import { GoogleLogin } from "@react-oauth/google";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { userApi } from "../api/axios";
import { useUserAuth } from "../context/UserAuthContext";

// Renders Google's official button (themed for dark UI).
// After sign-in, redirects admins to /admin and users to /profile (or `redirectTo`).
export default function GoogleButton({ redirectTo = "/profile" }) {
  const { setSession } = useUserAuth();
  const navigate = useNavigate();
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

  const handleCredential = async (credentialResponse) => {
    try {
      const res = await userApi.post("/users/google", {
        credential: credentialResponse.credential,
      });
      setSession(res.data);
      toast.success("Signed in with Google!");
      if (res.data.user?.role === "admin") {
        navigate("/admin");
      } else {
        navigate(redirectTo);
      }
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Google sign-in failed. Try again."
      );
    }
  };

  if (!clientId || clientId.includes("your_google_client_id")) {
    return (
      <div className="text-center text-xs text-slate-600 border border-dashed border-white/10 rounded-xl py-3 px-4">
        Set <code className="text-slate-400">VITE_GOOGLE_CLIENT_ID</code> in
        your frontend <code className="text-slate-400">.env</code> to enable
        Google sign-in.
      </div>
    );
  }

  return (
    <div className="flex justify-center [color-scheme:light]">
      <GoogleLogin
        onSuccess={handleCredential}
        onError={() => toast.error("Google sign-in failed")}
        theme="filled_black"
        shape="pill"
        size="large"
        text="continue_with"
        width="320"
      />
    </div>
  );
}
