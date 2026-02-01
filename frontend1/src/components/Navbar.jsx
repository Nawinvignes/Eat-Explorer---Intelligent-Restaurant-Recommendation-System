import "../styles/Navbar.css";
import Logo from "../assets/logo.png"; // ← IMPORT YOUR LOGO

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-left">

        {/* LOGO + TEXT */}
        <div className="nav-brand">
          <img src={Logo} alt="FoodFinder Logo" className="nav-logo-img" />
          <span className="nav-logo">FOOD EYES</span>
        </div>

      </div>
    </nav>
  );
}
