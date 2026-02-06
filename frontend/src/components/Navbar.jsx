import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between">
      <Link to="/" className="font-bold text-xl">NGO Platform</Link>

      <div className="space-x-4">
        <Link to="/activities">Activities</Link>
        <Link to="/volunteer">Volunteer</Link>

        {user ? (
          <>
            <Link to="/admin">Dashboard</Link>
            <button onClick={logout} className="ml-2 underline">
              Logout
            </button>
          </>
        ) : (
          <Link to="/login">Admin Login</Link>
        )}
      </div>
    </nav>
  );
}
