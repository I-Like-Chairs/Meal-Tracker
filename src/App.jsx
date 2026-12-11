import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Recipes from "./pages/Recipes.jsx";
import RecipeDetails from "./pages/RecipesDetails.jsx";
import ShoppingList from "./pages/ShoppingList.jsx";
import Calendar from "./pages/Calendar.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "contact", element: <Contact /> },
      { path: "recipes", element: <Recipes /> },
      { path: "recipes/:id", element: <RecipeDetails /> },
      { path: "shopping-list", element: <ShoppingList /> },
      { path: "calendar", element: <Calendar /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
