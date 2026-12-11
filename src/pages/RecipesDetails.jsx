import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import IngredientItem from "../components/IngredientItem.jsx";
import AddToCalendar from "../components/AddToCalendar.jsx";
import "./RecipesDetails.css";

function RecipeDetails() {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);
  const [allIngredients, setAllIngredients] = useState([]);
  const [shoppingList, setShoppingList] = useState(
    JSON.parse(localStorage.getItem("shoppingList") || "[]"),
  );

  useEffect(() => {
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then((response) => response.json())
      .then((data) => setMeal(data.meals[0]));
  }, [id]);

  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/list.php?i=list")
      .then((response) => response.json())
      .then((data) => setAllIngredients(data.meals));
  }, []);

  useEffect(() => {
    localStorage.setItem("shoppingList", JSON.stringify(shoppingList));
  }, [shoppingList]);

  function isInShoppingList(item) {
    return shoppingList.some(
      (x) => x.name === item.name && x.measure === item.measure,
    );
  }

  function addToShoppingList(item) {
    if (isInShoppingList(item)) return;

    setShoppingList([
      ...shoppingList,
      {
        id: Date.now(),
        name: item.name,
        measure: item.measure,
        done: false,
        important: false,
      },
    ]);
  }

  if (meal === null) {
    return <p>Loading...</p>;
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
      <img src={meal.strMealThumb} alt={meal.strMeal} className="meal-image" />
      <p>
        {meal.strCategory} | {meal.strArea}
      </p>
      <AddToCalendar meal={meal} />
      <h2>Ingredients</h2>
      <p>Click an ingredient to add it to your shopping list.</p>
      <div className="ingredients">
        {ingredients.map((item) => (
          <IngredientItem
            key={item.id}
            item={item}
            allIngredients={allIngredients}
            isAdded={isInShoppingList(item)}
            onAdd={addToShoppingList}
          />
        ))}
      </div>

      <h2>Instructions</h2>
      <p className="instructions">{meal.strInstructions}</p>
    </div>
  );
}

export default RecipeDetails;
