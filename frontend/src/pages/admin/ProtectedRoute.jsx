import { Navigate } from "react-router-dom";
import { useUserAuth } from "../../context/UserAuthContext";
import Loader from "../../components/Loader";

// Only logged-in ADMINS can access admin routes.
export default function ProtectedRoute({ children }) {
  const { user, loading } = useUserAuth();

  if (loading) {
    return (
      <div className="min-h-screen grid place-items-center bg-dark">
        <Loader label="Verifying access..." />
      </div>
    );
  }

  // Not logged in -> go to login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Logged in but NOT an admin -> send to user dashboard
  if (user.role !== "admin") {
    return <Navigate to="/profile" replace />;
  }

  return children;
}
