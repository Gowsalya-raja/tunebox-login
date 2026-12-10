
import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate,
  useLocation
} from "react-router-dom";

import axios from "axios";
import "./App.css";

// Login page
function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    // Check empty fields
    if (!email.trim() || !password.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    // Check email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    // Check password length
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    try {
      setLoading(true);

      // Send login details to the backend
      const response = await axios.post("/api/login", {
        email: email.trim(),
        password: password
      });

      if (response.data.success) {
        navigate("/dashboard", {
          replace: true,
          state: {
            email: response.data.user.email
          }
        });
      }

    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to connect to the server. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">

      <div className="welcome-section">

        <div className="brand">
          <div className="brand-icon">T</div>
          <h2>TuneBox</h2>
        </div>

        <div className="welcome-content">
          <span className="welcome-tag">
            YOUR SPACE. YOUR SUCCESS.
          </span>

          <h1>
            Everything you need,
            <span> in one workspace.</span>
          </h1>

          <p>
            Organize your work, manage your goals,
            and make every day productive with TuneBox.
          </p>

          <div className="features">
            <div>✓ Simple and organized workspace</div>
            <div>✓ Manage your daily activities</div>
            <div>✓ Stay focused on your goals</div>
          </div>
        </div>

        <div className="left-footer">
          © 2026 TuneBox. All rights reserved.
        </div>

      </div>

      <div className="form-section">

        <div className="login-card">

          <div className="mobile-brand">
            <div className="brand-icon">T</div>
            <h2>TuneBox</h2>
          </div>

          <div className="form-heading">
            <h1>Welcome back!</h1>
            <p>Enter your details to access your account.</p>
          </div>

          <form onSubmit={handleLogin}>

            <div className="input-group">
              <label htmlFor="email">Email address</label>

              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
            </div>

            <div className="input-group">
              <label htmlFor="password">Password</label>

              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
            </div>

            {error && (
              <div className="error-message" role="alert">
                ⚠ {error}
              </div>
            )}

            <button
              type="submit"
              className="login-button"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign in →"}
            </button>

          </form>

          <div className="demo-info">
            <p>Demo account</p>
            <span>Email: demo@tunebox.com</span>
            <span>Password: Welcome123</span>
          </div>

          <div className="form-footer">
            Secure your day. Simplify your work.
          </div>

        </div>
      </div>
    </div>
  );
}


// Dashboard page
function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email || "User";

  const handleLogout = () => {
    navigate("/", { replace: true });
  };

  return (
    <div className="dashboard-container">

      <nav className="dashboard-nav">
        <div className="brand">
          <div className="brand-icon">T</div>
          <h2>TuneBox</h2>
        </div>

        <button
          className="logout-button"
          onClick={handleLogout}
        >
          Logout
        </button>
      </nav>

      <div className="dashboard-content">

        <div className="dashboard-badge">
          ✓ LOGIN SUCCESSFUL
        </div>

        <h1>Welcome to your Dashboard!</h1>

        <p>
          You have successfully logged into your TuneBox account.
        </p>

        <div className="dashboard-card">
          <div className="dashboard-icon">👋</div>

          <h2>Hello, {email}!</h2>

          <p>
            Your workspace is ready. Start organizing
            your day and achieving your goals.
          </p>
        </div>

        <div className="dashboard-stats">

          <div className="stat-card">
            <h3>01</h3>
            <p>Your Workspace</p>
          </div>

          <div className="stat-card">
            <h3>Ready</h3>
            <p>Account Status</p>
          </div>

          <div className="stat-card">
            <h3>100%</h3>
            <p>Productivity Starts Here</p>
          </div>

        </div>
      </div>
    </div>
  );
}


// Main application
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
