import { Link } from "react-router-dom";
function NavigationBar() {
  return (
    <nav
      style={{
        display: "flex",
        gap: "1rem",
        padding: "1rem",
        backgroundColor: "#382e2e",
      }}
    >
      <Link to="/" className="Link">
        Home
      </Link>
      <Link to="/about" className="Link">
        About
      </Link>
      <Link to="/contact" className="Link">
        Contact
      </Link>
      <Link to="/recipes" className="Link">
        Recipes
      </Link>
      <Link to="/shopping-list" className="Link">
        Shopping List
      </Link>
      <Link to="/calendar" className="Link">
        Calendar
      </Link>
    </nav>
  );
}
export default NavigationBar;
