import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./RecipesDetails.css";
import IngredientImage from "../components/IngredientImage";

function RecipeDetails() {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);
  const [allIngredients, setAllIngredients] = useState([]);

  useEffect(() => {
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then((response) => response.json())
      .then((data) => {
        console.log(data.meals[0]);
        setMeal(data.meals[0]);
      });
  }, [id]);

  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/list.php?i=list")
      .then((response) => response.json())
      .then((data) => setAllIngredients(data.meals));
  }, []);

  if (meal === null) {
    return <p>Ładowanie...</p>;
  }

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (name) {
      ingredients.push({ id: i, name: name, measure: measure });
    }
  }

  return (
    <div className="recipe-details">
      <h1>{meal.strMeal}</h1>
      <img src={meal.strMealThumb} alt={meal.strMeal} />
      <p>
        {meal.strCategory} | {meal.strArea}
      </p>

      <h2>Ingredients</h2>
      <div className="ingredients">
        {ingredients.map((item) => (
          <div key={item.id} className="ingredient">
            <IngredientImage name={item.name} allIngredients={allIngredients} />
            <span>
              {item.measure} {item.name}
            </span>
          </div>
        ))}
      </div>
      <h2>Instructions</h2>
      <p className="instructions">{meal.strInstructions}</p>
    </div>
  );
}

export default RecipeDetails;
