import { useEffect, useState } from "react";
import "./Recipes.css";
import RecipesFilters from "../components/RecipesFilters.jsx";
import RecipesCard from "../components/RecipesCard.jsx";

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

  function addToCalendar(meal, date) {
    const saved = JSON.parse(localStorage.getItem("calendar") || "[]");

    saved.push({
      id: Date.now(),
      date: date,
      name: meal.strMeal,
      image: meal.strMealThumb,
      mealId: meal.idMeal,
    });

    localStorage.setItem("calendar", JSON.stringify(saved));
  }

  return (
    <div>
      <h1>Recipes</h1>

      <RecipesFilters
        search={search}
        onSearchChange={setSearch}
        category={category}
        onCategoryChange={setCategory}
        categories={categories}
      />

      {filteredMeals.length === 0 && <p>No recipes found.</p>}

      <ul className="recipes-grid">
        {filteredMeals.map((meal) => (
          <RecipesCard key={meal.idMeal} meal={meal} />
        ))}
      </ul>
    </div>
  );
}

export default Recipes;
