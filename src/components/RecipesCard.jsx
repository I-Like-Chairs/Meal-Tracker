import { Link } from "react-router-dom";

function RecipesCard({ meal }) {
  return (
    <li className="recipe-card">
      <Link to={`/recipes/${meal.idMeal}`}>
        <img src={meal.strMealThumb} alt={meal.strMeal} />
        <h2>{meal.strMeal}</h2>
      </Link>
    </li>
  );
}

export default RecipesCard;
