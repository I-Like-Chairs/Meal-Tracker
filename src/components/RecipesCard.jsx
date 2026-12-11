import { Link } from "react-router-dom";
import AddToCalendar from "./AddToCalendar.jsx";

function RecipeCard({ meal }) {
  return (
    <li className="recipe-card">
      <Link to={`/recipes/${meal.idMeal}`}>
        <img src={meal.strMealThumb} alt={meal.strMeal} />
        <h2>{meal.strMeal}</h2>
      </Link>

      <AddToCalendar meal={meal} />
    </li>
  );
}

export default RecipeCard;
