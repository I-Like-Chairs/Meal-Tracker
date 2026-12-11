import { Link } from "react-router-dom";
function NavigationBar() {
  return (
    <nav
      style={{
        display: "flex",
        gap: "1rem",
        padding: "1rem",
        backgroundColor: "#382e2e",
        justifyContent: "space-between",
        color: "white",
        textDecoration: "none",
        fontWeight: "bold",
        fontSize: "1.2rem",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
        }}
      >
        <h1>🌮 Meal Tracker 🌮</h1>
      </div>
      <div
        style={{
          display: "flex",
          gap: "1rem",
          padding: "1rem",
          backgroundColor: "#382e2e",
          justifyContent: "space-around",
          color: "white",
          textDecoration: "none",
          fontWeight: "bold",
          fontSize: "1.2rem",
          alignItems: "center",
        }}
      >
        <Link to="/" className="Link">
          Home
        </Link>
        <Link to="/about" className="Link">
          About
        </Link>
        {/* <Link to="/contact" className="Link">
        Contact
      </Link> */}
        <Link to="/recipes" className="Link">
          Recipes
        </Link>
        <Link to="/shopping-list" className="Link">
          Shopping List
        </Link>
        <Link to="/calendar" className="Link">
          Calendar
        </Link>
      </div>
    </nav>
  );
}
export default NavigationBar;
