import { Outlet } from "react-router-dom";
import NavigationBar from "./NavigationBar.jsx";
import Footer from "./Footer.jsx";

function Layout() {
  return (
    <>
      <NavigationBar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default Layout;
