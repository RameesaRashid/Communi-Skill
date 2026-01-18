import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  BookOpen,
  Compass,
  LayoutDashboard,
  LogOut,
  Award,
} from "lucide-react";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 ">
      <div className="container mx-auto px-4 h-22 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 text-teal-500 font-black text-xl tracking-tight"
        >
          CommuniSkill
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-bold text-slate-600">
          <Link
            to="/discovery"
            className="flex items-center gap-2 hover:text-teal-600 transition-colors"
          >
            <Compass size={18} /> Explore Skills
          </Link>
          {user && (
            <Link
              to="/dashboard"
              className="flex gap-2 text-slate-600 hover:text-teal-600 font-medium"
            >
              <LayoutDashboard size={18} />
              My Dashboard
            </Link>
          )}
        </div>

        {/* User Actions */}
        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-4">
              
              <span className="flex gap-2 text-sm font-semibold text-slate-700 bg-teal-100 px-3 py-2 rounded-2xl">
                <Award size={18} />
                {user.credits} Credits
              </span>
              <button
                onClick={logout}
                className="flex gap-2 text-center items-center text-slate-500 hover:text-red-500"
              >
                <LogOut size={16} />
                Logout
              </button>
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="text-slate-600 font-medium px-2 py-2"
              >
                Log In
              </Link>
              <Link
                to="/signup"
                className=" text-black px-4 py-1 rounded-sm font-bold hover:bg-teal-500 border-1 border-teal-800 transition-all"
              >
                Join
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
