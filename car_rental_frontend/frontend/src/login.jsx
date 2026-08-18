import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import api from "./api";
import { useAuth } from "./AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    setLoading(true);
    try {
      const response = await api.post("/auth/login/", { email, password });
      login(response.data.user, response.data.token);
      navigate("/home");
    } catch (err) {
      const data = err.response && err.response.data;
      const message =
        (data && (data.non_field_errors || data.detail || data.email)) ||
        "Invalid email or password.";
      setError(Array.isArray(message) ? message[0] : message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="container-fluid"
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#0d6efd,#0dcaf0,#6f42c1)",
      }}
    >
      <div className="row min-vh-100 align-items-center justify-content-center">

        {/* Left Side */}
        <div className="col-lg-6 d-none d-lg-flex flex-column justify-content-center text-white p-5">
          <h1 className="display-4 fw-bold">
            Drive Your Dream Car
          </h1>

          <p className="fs-5 mt-3">
            Welcome to our professional Car Rental System.
            Book luxury, SUV, and economy cars with
            secure and hassle-free online booking.
          </p>

          <img
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900"
            alt="Car"
            className="img-fluid rounded-4 shadow-lg mt-4"
          />
        </div>

        {/* Login Card */}
        <div className="col-lg-4 col-md-7 col-sm-10">
          <div
            className="card border-0 shadow-lg rounded-4"
            style={{ overflow: "hidden" }}
          >
            <div className="card-body p-5">

              <div className="text-center mb-4">
                <div
                  className="bg-primary text-white rounded-circle mx-auto d-flex align-items-center justify-content-center"
                  style={{
                    width: "70px",
                    height: "70px",
                    fontSize: "30px",
                  }}
                >
                  🚗
                </div>

                <h2 className="fw-bold mt-3">
                  Welcome Back
                </h2>

                <p className="text-muted">
                  Sign in to continue
                </p>
              </div>

              {error && (
                <div className="alert alert-danger py-2">{error}</div>
              )}

              <form onSubmit={handleLogin}>
                {/* Email */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Email Address
                  </label>

                  <input
                    type="email"
                    className="form-control form-control-lg"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                {/* Password */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Password
                  </label>

                  <div className="input-group">

                    <input
                      type={showPassword ? "text" : "password"}
                      className="form-control form-control-lg"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) =>
                        setPassword(e.target.value)
                      }
                    />

                    <button
                      className="btn btn-outline-secondary"
                      type="button"
                      onClick={() =>
                        setShowPassword(!showPassword)
                      }
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>

                  </div>
                </div>

                {/* Remember & Forgot */}
                <div className="d-flex justify-content-between mb-4">
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                    />
                    <label className="form-check-label">
                      Remember Me
                    </label>
                  </div>
                </div>

                {/* Login Button */}
                <button
                  type="submit"
                  className="btn btn-primary btn-lg w-100 rounded-pill"
                  disabled={loading}
                >
                  {loading ? "Signing in..." : "Login"}
                </button>

                <div className="text-center mt-4">
                  <small className="text-muted">
                    Don't have an account?{" "}
                    <Link to="/register" className="text-decoration-none">
                      Register
                    </Link>
                  </small>
                </div>
              </form>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Login;
