import { useState, useRef, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  Compass,
  LayoutDashboard,
  LogOut,
  Settings,
  User as UserIcon,
  ChevronDown,
  Coins,
  Plus,
  ShieldCheck,
  Menu,
  X,
} from "lucide-react";
import toast from "react-hot-toast";
import BuyCreditsModal from "../components/BuyCreditsModal";
import logo from "../assets/logo.png";

// 1. FIXED: Component declared OUTSIDE of the Navbar render function
const ActiveLine = () => (
  <div className="absolute -bottom-[26px] left-0 right-0 h-[3px] bg-teal-600 rounded-t-full" />
);

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const prevCredits = useRef(user?.credits);

  const [isBuyModalOpen, setIsBuyModalOpen] = useState(false);

  // 2. FIXED: Improved isActive logic to handle "Explore Skills" correctly
  const isActive = (path: string) => {
    return location.pathname === path;
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (user && prevCredits.current !== undefined) {
      if (user.credits > prevCredits.current) {
        const diff = user.credits - prevCredits.current;
        toast(`+${diff} Credits Earned!`, {
          icon: "💰",
          duration: 4000,
          style: {
            background: "#059669",
            color: "#fff",
            fontWeight: "bold",
            borderRadius: "20px",
          },
        });
      }
    }
    prevCredits.current = user?.credits;
  }, [user?.credits]);

  const handleLogout = () => {
    logout();
    setIsDropdownOpen(false);
    setIsMobileMenuOpen(false);
    navigate("/login");
  };

  const navItemStyles = (path: string) => `
    relative flex items-center gap-2 transition-colors py-2 px-1
    ${isActive(path) ? "text-teal-600 font-bold" : "text-slate-600 hover:text-teal-600"}
  `;

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="container mx-auto h-20 flex items-center justify-between px-4">
        <div className="flex items-center gap-8 lg:gap-12">
          <Link to="/" className="flex items-center">
            <img className="w-auto h-10 lg:h-12" src={logo} alt="CommuniSkill" />
          </Link>

          <div className="hidden md:flex gap-6 lg:gap-8 text-sm font-medium">
            {/* Explore Skills Link */}
            <Link to="/" className={navItemStyles("/")}>
              Explore Skills
              {isActive("/") && <ActiveLine />}
            </Link>

            {user?.role === "admin" && (
              <Link to="/admin" className={navItemStyles("/admin")}>
                Admin Console
                {isActive("/admin") && <ActiveLine />}
              </Link>
            )}

            {user && user.role !== "admin" && (
              <Link to="/dashboard" className={navItemStyles("/dashboard")}>
                My Dashboard
                {isActive("/dashboard") && <ActiveLine />}
              </Link>
            )}

            <Link to="/about" className={navItemStyles("/about")}>
              About
              {isActive("/about") && <ActiveLine />}
            </Link>

            <Link to="/contact" className={navItemStyles("/contact")}>
              Contact Us
              {isActive("/contact") && <ActiveLine />}
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-3 md:gap-4">
              {user.role === "user" && (
                <div className="hidden sm:flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-full border border-slate-200">
                  <Coins size={16} className="text-teal-600" />
                  <span className="font-bold text-slate-700 text-sm">{user.credits}</span>
                  <button
                    onClick={() => setIsBuyModalOpen(true)}
                    className="ml-1 p-0.5 bg-teal-600 text-white rounded-full hover:bg-teal-700 transition-all"
                  >
                    <Plus size={14} strokeWidth={3} />
                  </button>
                </div>
              )}

              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center gap-2 p-1 pr-3 hover:bg-slate-50 rounded-full border border-slate-200 transition-all"
                >
                  <div className="w-8 h-8 bg-slate-900 rounded-full flex items-center justify-center text-white">
                    <UserIcon size={15} />
                  </div>
                  <ChevronDown
                    size={14}
                    className={`hidden sm:block text-slate-400 transition-transform ${isDropdownOpen ? "rotate-180" : ""}`}
                  />
                </button>

                {isDropdownOpen && (
                  <div className="absolute right-0 mt-3 w-56 bg-white border border-slate-200 rounded-xl shadow-2xl py-2 overflow-hidden animate-in fade-in zoom-in-95 duration-100">
                    {user.role !== "admin" && (
                      <>
                        <Link
                          to={`/profile/${user._id}`}
                          onClick={() => setIsDropdownOpen(false)}
                          className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-teal-600"
                        >
                          <UserIcon size={18} /> Public Profile
                        </Link>
                        <Link
                          to="/settings"
                          onClick={() => setIsDropdownOpen(false)}
                          className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-teal-600"
                        >
                          <Settings size={18} /> Account Settings
                        </Link>
                      </>
                    )}
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-3 w-full px-4 py-3 text-sm font-bold text-red-500 hover:bg-red-50 border-t border-slate-100"
                    >
                      <LogOut size={18} /> Logout
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-3">
              <Link to="/login" className="text-slate-600 font-bold text-sm px-4 py-2 hover:text-teal-600">
                Log In
              </Link>
              <Link to="/signup" className="bg-teal-600 text-white px-6 py-2.5 rounded-full font-bold text-sm hover:bg-teal-700 shadow-lg shadow-teal-600/20 active:scale-95">
                Join Now
              </Link>
            </div>
          )}

          <button
            className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 py-4 px-4 space-y-2">
          <Link
            to="/discovery"
            onClick={() => setIsMobileMenuOpen(false)}
            className={`flex items-center gap-3 font-bold p-3 rounded-xl ${isActive("/discovery") ? "bg-teal-50 text-teal-600" : "text-slate-600"}`}
          >
            <Compass size={20} /> Explore Skills
          </Link>
          <Link to="/about" onClick={() => setIsMobileMenuOpen(false)} className={`flex items-center gap-3 font-bold p-3 rounded-xl ${isActive("/about") ? "bg-teal-50 text-teal-600" : "text-slate-600"}`}>About</Link>
          <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)} className={`flex items-center gap-3 font-bold p-3 rounded-xl ${isActive("/contact") ? "bg-teal-50 text-teal-600" : "text-slate-600"}`}>Contact Us</Link>
        </div>
      )}

      <BuyCreditsModal isOpen={isBuyModalOpen} onClose={() => setIsBuyModalOpen(false)} />
    </nav>
  );
};

export default Navbar;