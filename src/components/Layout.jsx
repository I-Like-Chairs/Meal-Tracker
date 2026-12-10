import { Outlet } from 'react-router-dom';
import NavigationBar from './NavigationBar.jsx';

function Layout() {
  return (
    <>
      <NavigationBar />
      <main>
        <Outlet />
      </main>
    </>
  );
}

export default Layout;