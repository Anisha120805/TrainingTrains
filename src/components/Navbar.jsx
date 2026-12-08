import { useState } from "react";
import {
  Menu,
  X,
  LogIn,
  LogOut,
  ShieldCheck,
  Moon,
  Sun,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { logoutUser } from "../services/authService";

const Navbar = ({
  setPage,
  setShowLogin,
  darkMode,
  setDarkMode,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const {
    loggedIn,
    currentUser,
    isAdmin,
  } = useAuth();

  const navigate = (page) => {
    setPage(page);
    setMobileOpen(false);
  };

  const handleLogout = async () => {
    try {
      await logoutUser();
      alert("Logged out successfully.");
      navigate("home");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div
          className="logo"
          onClick={() => navigate("home")}
        >
          Training<span>Trains</span>
        </div>

        <div className={`nav-links ${mobileOpen ? "open" : ""}`}>
          <button onClick={() => navigate("home")}>
            Home
          </button>

          <button onClick={() => navigate("courses")}>
            Courses
          </button>

          <button onClick={() => navigate("internship")}>
            Internship
          </button>

          <button onClick={() => navigate("services")}>
            Services
          </button>

          <button onClick={() => navigate("contact")}>
            Contact
          </button>

          {isAdmin && (
            <button
              className="admin-link"
              onClick={() => navigate("admin")}
            >
              <ShieldCheck size={17} />
              Admin
            </button>
          )}
        </div>

        <div className="nav-actions">
          <button
            className="theme-btn"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {loggedIn ? (
            <>
              <span className="user-email">
                {currentUser?.email}
              </span>

              <button
                className="logout-btn"
                onClick={handleLogout}
              >
                <LogOut size={17} />
                Logout
              </button>
            </>
          ) : (
            <button
              className="login-btn"
              onClick={() => setShowLogin(true)}
            >
              <LogIn size={17} />
              Login
            </button>
          )}

          <button
            className="mobile-menu"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;