import { Link } from "react-router-dom";
import "../css/Navbar.css";

function NavBar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        {/* Link for the main logo/brand that goes to home */}
        <Link to="/">Movie App</Link>
      </div>
      <div className="navbar-links">
        {/* Navigation Link for Home */}
        <Link to="/" className="nav-link" style={{ marginRight: '30px' }}>
          Home
        </Link>
        {/* Navigation Link for Favorites */}
        <Link to="/favorites" className="nav-link">
          Favorites
        </Link>
      </div>
    </nav>
  );
}

export default NavBar;