import { Navigate } from "react-router-dom";

// Admin login is now unified with the main login page.
// Admins simply log in at /login and are auto-redirected to /admin.
export default function AdminLogin() {
  return <Navigate to="/login" replace />;
}
