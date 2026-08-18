import { Link, useNavigate } from "react-router-dom";
import "./navbar.css";
import { useAuth } from "./AuthContext";

function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow sticky-top">
      <div className="container">

        {/* Logo */}
        <Link
          className="navbar-brand fw-bold fs-3 d-flex align-items-center"
          to={isAuthenticated ? "/home" : "/"}
        >
          🚗 <span className="ms-2">Car Rental</span>
        </Link>

        {/* Mobile Toggle Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Links */}
        <div
          className="collapse navbar-collapse justify-content-end"
          id="navbarNav"
        >
          <ul className="navbar-nav align-items-lg-center">

            {isAuthenticated && (
              <>
                <li className="nav-item mx-2">
                  <Link className="nav-link fw-semibold" to="/home">
                    Home
                  </Link>
                </li>

                <li className="nav-item mx-2">
                  <Link className="nav-link fw-semibold" to="/about">
                    About
                  </Link>
                </li>

                <li className="nav-item mx-2">
                  <Link className="nav-link fw-semibold" to="/contact">
                    Contact
                  </Link>
                </li>

                {user && (
                  <li className="nav-item mx-2 text-white-50 small">
                    Hi, {user.first_name || user.username}
                  </li>
                )}

                <li className="nav-item ms-lg-3 mt-3 mt-lg-0">
                  <button
                    className="btn btn-warning px-4 fw-bold rounded-pill"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </li>
              </>
            )}

            {!isAuthenticated && (
              <>
                <li className="nav-item mx-2">
                  <Link className="nav-link fw-semibold" to="/">
                    Login
                  </Link>
                </li>
                <li className="nav-item ms-lg-3 mt-3 mt-lg-0">
                  <Link className="btn btn-warning px-4 fw-bold rounded-pill" to="/register">
                    Register
                  </Link>
                </li>
              </>
            )}

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
