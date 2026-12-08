import { useState } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import LoginModal from "./components/LoginModal";
import RegisterModal from "./components/RegisterModal";

import Home from "./pages/Home";
import Courses from "./pages/Courses";
import Internship from "./pages/Internship";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Admin from "./pages/Admin";

import { useAuth } from "./context/AuthContext";

const App = () => {
  const [page, setPage] = useState("home");

  const [showLogin, setShowLogin] =
    useState(false);

  const [showRegister, setShowRegister] =
    useState(false);

  const [darkMode, setDarkMode] =
    useState(false);

  const { loadingAuth } = useAuth();

  const renderPage = () => {
    switch (page) {
      case "courses":
        return <Courses setPage={setPage} />;

      case "internship":
        return <Internship />;

      case "services":
        return <Services />;

      case "contact":
        return <Contact />;

      case "admin":
        return <Admin />;

      case "home":
      default:
        return <Home setPage={setPage} />;
    }
  };

  if (loadingAuth) {
    return (
      <div className="app-loading">
        <div className="loader"></div>
        <h2>TrainingTrains</h2>
        <p>Initializing application...</p>
      </div>
    );
  }

  return (
    <div
      className={`app ${
        darkMode ? "dark" : ""
      }`}
    >
      <Navbar
        setPage={setPage}
        setShowLogin={setShowLogin}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <main>
        {renderPage()}
      </main>

      <Footer setPage={setPage} />

      {showLogin && (
        <LoginModal
          setShowLogin={setShowLogin}
          setShowRegister={setShowRegister}
        />
      )}

      {showRegister && (
        <RegisterModal
          setShowRegister={setShowRegister}
          setShowLogin={setShowLogin}
        />
      )}
    </div>
  );
};

export default App;