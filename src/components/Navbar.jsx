import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const { pathname } = useLocation();

  const handleHomeClick = (e) => {
    if (pathname === "/") {
      e.preventDefault();
      window.location.href = "/";
    }
  };

  return (
    <nav className="navbar">
      <Link className="logo" to="/" onClick={handleHomeClick}>
        <span>Movie<span className="logo-dot">Explorer</span></span>
      </Link>
      <Link className="nav-link" to="/" onClick={handleHomeClick}>
        Home
      </Link>
    </nav>
  );
}

export default Navbar;