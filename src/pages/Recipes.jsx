import { useEffect, useState } from "react";
import "./Recipes.css";
import { Link } from "react-router-dom";

function Recipes() {
  const [meals, setMeals] = useState([]);

  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood")
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        setMeals(data.meals);
      });
    console.log(meals);
  }, []);

  return (
    <div>
      <h1>Recipes</h1>

      <ul className="recipes-grid">
        {meals.map((meal) => (
          <li key={meal.idMeal} className="recipe-card">
            <Link to={`/recipes/${meal.idMeal}`}>
              <img src={meal.strMealThumb} alt={meal.strMeal} />
              <h2>{meal.strMeal}</h2>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Recipes;
