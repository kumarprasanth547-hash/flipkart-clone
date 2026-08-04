import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";
import "./Login.css";

function Login() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const { login, register } = useCart();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (isSignUp) {
      if (!name.trim() || !username.trim() || !password.trim()) {
        setError("Please fill in all fields.");
        return;
      }
      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
      }

      const result = await register(name, username, password);
      if (result.success) {
        navigate("/");
      } else {
        setError(result.message || "Failed to create account.");
      }
    } else {
      if (!username.trim() || !password.trim()) {
        setError("Please enter both username and password.");
        return;
      }

      const result = await login(username, password);
      if (result.success) {
        navigate("/");
      } else {
        setError(result.message || "Failed to log in.");
      }
    }
  };

  const toggleMode = () => {
    setIsSignUp(!isSignUp);
    setError("");
    setName("");
    setUsername("");
    setPassword("");
    setConfirmPassword("");
  };

  return (
    <div className="login-page">
      <Navbar />

      <main className="login-container">
        <div className="login-card">
          <div className="login-sidebar">
            <h2>{isSignUp ? "Looks like you're new here!" : "Login"}</h2>
            <p>
              {isSignUp
                ? "Sign up with your details to get started with Flipkart"
                : "Get access to your Orders, Wishlist and Recommendations"}
            </p>
            <div className="sidebar-illustration">{isSignUp ? "🚀" : "🛍️"}</div>
          </div>

          <div className="login-form-area">
            <form onSubmit={handleSubmit}>
              {error && <div className="login-error-alert">{error}</div>}

              {isSignUp && (
                <div className="input-group">
                  <input
                    type="text"
                    placeholder="Enter Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="login-input"
                    required
                  />
                </div>
              )}

              <div className="input-group">
                <input
                  type="text"
                  placeholder="Enter Username or Email"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="login-input"
                  required
                />
              </div>

              <div className="input-group">
                <input
                  type="password"
                  placeholder="Enter Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="login-input"
                  required
                />
              </div>

              {isSignUp && (
                <div className="input-group">
                  <input
                    type="password"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="login-input"
                    required
                  />
                </div>
              )}

              <p className="login-terms">
                By continuing, you agree to Flipkart's <a href="#">Terms of Use</a> and{" "}
                <a href="#">Privacy Policy</a>.
              </p>

              <button type="submit" className="login-submit-btn">
                {isSignUp ? "CONTINUE & CREATE ACCOUNT" : "LOGIN"}
              </button>

              <div className="toggle-auth-container">
                <button type="button" onClick={toggleMode} className="toggle-auth-btn">
                  {isSignUp
                    ? "Existing User? Log in"
                    : "New to Flipkart? Create an account"}
                </button>
              </div>

              {!isSignUp && (
                <div className="login-footer-hint">
                  <span>Demo Admin: </span>
                  <strong>admin / 123</strong>
                </div>
              )}
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Login;
