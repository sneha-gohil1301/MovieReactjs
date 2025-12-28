import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "15px", background: "#222", color: "#fff" }}>
      <Link to="/" style={{ color: "white", fontSize: "22px", textDecoration: "none" }}>
        🎬 MovieApp
      </Link>
    </nav>
  );
}

export default Navbar;
