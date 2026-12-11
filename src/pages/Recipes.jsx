import { useEffect, useState } from "react";
import "./Recipes.css";
import { Link } from "react-router-dom";

function Recipes() {
  const [meals, setMeals] = useState([]);
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState(
    sessionStorage.getItem("category") || "Breakfast",
  );
  const [search, setSearch] = useState(sessionStorage.getItem("search") || "");

  useEffect(() => {
    sessionStorage.setItem("search", search);
  }, [search]);

  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/categories.php")
      .then((response) => response.json())
      .then((data) => setCategories(data.categories));
  }, []);

  useEffect(() => {
    fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`)
      .then((response) => response.json())
      .then((data) => setMeals(data.meals));
    sessionStorage.setItem("category", category);
  }, [category]);

  const filteredMeals = meals.filter((meal) =>
    meal.strMeal.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div>
      <h1>Recipes</h1>

      <div className="filters">
        <input
          className="search-bar"
          type="text"
          placeholder="Search recipes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="category-select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat.idCategory} value={cat.strCategory}>
              {cat.strCategory}
            </option>
          ))}
        </select>
      </div>

      {filteredMeals.length === 0 && <p>No recipes found.</p>}

      <ul className="recipes-grid">
        {filteredMeals.map((meal) => (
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
