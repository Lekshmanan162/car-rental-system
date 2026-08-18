import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import api from "./api";
import { useAuth } from "./AuthContext";

function Register() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    if (!fullName || !email || !password || !confirmPassword) {
      setError("Please fill in all required fields.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const response = await api.post("/auth/register/", {
        full_name: fullName,
        email,
        phone,
        password,
        confirm_password: confirmPassword,
      });
      login(response.data.user, response.data.token);
      navigate("/home");
    } catch (err) {
      const data = err.response && err.response.data;
      let message = "Registration failed. Please try again.";
      if (data) {
        const firstKey = Object.keys(data)[0];
        const value = data[firstKey];
        message = Array.isArray(value) ? value[0] : value;
      }
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="container-fluid"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#0d6efd,#0dcaf0,#6f42c1)",
      }}
    >
      <div className="row min-vh-100 align-items-center justify-content-center">
        <div className="col-lg-5 col-md-8 col-sm-10">
          <div className="card border-0 shadow-lg rounded-4" style={{ overflow: "hidden" }}>
            <div className="card-body p-5">

              <div className="text-center mb-4">
                <div
                  className="bg-primary text-white rounded-circle mx-auto d-flex align-items-center justify-content-center"
                  style={{ width: "70px", height: "70px", fontSize: "30px" }}
                >
                  🚗
                </div>
                <h2 className="fw-bold mt-3">Create Account</h2>
                <p className="text-muted">Sign up to start booking cars</p>
              </div>

              {error && <div className="alert alert-danger py-2">{error}</div>}

              <form onSubmit={handleRegister}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Full Name</label>
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    placeholder="Enter your full name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Email Address</label>
                  <input
                    type="email"
                    className="form-control form-control-lg"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Phone Number</label>
                  <input
                    type="tel"
                    className="form-control form-control-lg"
                    placeholder="Enter your phone number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Password</label>
                  <input
                    type="password"
                    className="form-control form-control-lg"
                    placeholder="Create a password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">Confirm Password</label>
                  <input
                    type="password"
                    className="form-control form-control-lg"
                    placeholder="Re-enter your password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary btn-lg w-100 rounded-pill"
                  disabled={loading}
                >
                  {loading ? "Creating account..." : "Register"}
                </button>

                <div className="text-center mt-4">
                  <small className="text-muted">
                    Already have an account?{" "}
                    <Link to="/" className="text-decoration-none">
                      Login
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

export default Register;
