import { Link } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
function NavigationBar() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  return (
    <nav
      style={{
        display: "flex",
        gap: "1rem",
        padding: "1rem",
        backgroundColor: theme === "dark" ? "#382e2e" : "#b4a292",
        justifyContent: "space-between",
        color: "white",
        textDecoration: "none",
        fontWeight: "bold",
        fontSize: "1.2rem",
        flexWrap: "wrap",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
        }}
      >
        <h1
          style={{
            fontSize: "clamp(1.4rem, 5vw, 2.2rem)",
            margin: 0,
            fontFamily: "Ga Maamli",
          }}
        >
          🌮 Meal Tracker 🌮
        </h1>
      </div>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "1rem",
          padding: "1rem",
          backgroundColor: theme === "dark" ? "#382e2e" : "#b4a292",
          justifyContent: "center",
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

        {
          // none of these are used, maybe in the future, but for now, they are commented out
          /* <Link to="/about" className="Link">
          About
        </Link> */
        }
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
        <ThemeToggle />
      </div>
    </nav>
  );
}
export default NavigationBar;
