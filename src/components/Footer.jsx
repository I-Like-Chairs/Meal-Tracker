function Footer() {
  return (
    <footer
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "0.5rem 1rem",
        padding: "1rem",
        backgroundColor: "#382e2e",
      }}
    >
      <span style={{ color: "white" }}>© 2026 Meal Tracker</span>
      <span style={{ color: "white" }}>All rights reserved.</span>
      <span style={{ color: "white" }}>Author: Piotr Huras</span>
    </footer>
  );
}
export default Footer;
