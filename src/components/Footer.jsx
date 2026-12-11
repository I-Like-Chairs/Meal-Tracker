import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext.jsx";
function Footer() {
  const { theme } = useContext(ThemeContext);
  return (
    <footer
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "0.5rem 1rem",
        padding: "1rem",
        backgroundColor: theme === "dark" ? "#382e2e" : "#b4a292",
      }}
    >
      <span style={{ color: "white" }}>© 2026 Meal Tracker</span>
      <span style={{ color: "white" }}>All rights reserved.</span>
      <span style={{ color: "white" }}>Author: Piotr Huras</span>
    </footer>
  );
}
export default Footer;
