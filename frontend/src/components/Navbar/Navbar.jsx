import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {

  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role")?.toUpperCase();

  const handleLogout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("email");

    alert("Logged Out Successfully");

    navigate("/login");
  };

  return (
    <nav className="navbar">

      <div className="logo">
        <Link to="/" className="logo-link">
          Smart<span>Serve</span>
        </Link>
      </div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/services">Services</Link></li>
        <li><Link to="/reviews">Reviews</Link></li>
      </ul>

      <div className="auth-buttons">

        {!token ? (

          <>
            <Link to="/login" className="login-btn">
              Login
            </Link>

            <Link to="/register" className="register-btn">
              Register
            </Link>
          </>

        ) : (

          <>
            {role === "ADMIN" && (
              <Link to="/admin" className="login-btn">
                Dashboard
              </Link>
            )}

            {role === "PROVIDER" && (
              <Link to="/provider" className="login-btn">
                Dashboard
              </Link>
            )}

            {role === "USER" && (
              <Link to="/user" className="login-btn">
                Dashboard
              </Link>
            )}

            <button
              onClick={handleLogout}
              className="register-btn"
            >
              Logout
            </button>

          </>

        )}

      </div>

    </nav>
  );
}

export default Navbar;