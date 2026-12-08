import { useState } from "react";

import {
  X,
  LoaderCircle,
} from "lucide-react";

import {
  loginUser,
} from "../services/authService";

const LoginModal = ({
  setShowLogin,
  setShowRegister,
}) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!email || !password) {
      setError("Email and password are required.");
      return;
    }

    try {
      setLoading(true);

      await loginUser(email, password);

      alert("Login successful.");

      setShowLogin(false);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="auth-modal">
        <button
          className="modal-close"
          onClick={() => setShowLogin(false)}
        >
          <X />
        </button>

        <h2>Welcome Back</h2>

        <p>Login to your TrainingTrains account.</p>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>

            <input
              type="email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              placeholder="Enter email"
            />
          </div>

          <div className="form-group">
            <label>Password</label>

            <input
              type="password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              placeholder="Enter password"
            />
          </div>

          <button
            className="primary-btn full-btn"
            disabled={loading}
          >
            {loading ? (
              <>
                <LoaderCircle
                  className="spin"
                  size={18}
                />
                Logging in...
              </>
            ) : (
              "Login"
            )}
          </button>
        </form>

        <p className="switch-auth">
          Don't have an account?

          <button
            onClick={() => {
              setShowLogin(false);
              setShowRegister(true);
            }}
          >
            Register
          </button>
        </p>
      </div>
    </div>
  );
};

export default LoginModal;