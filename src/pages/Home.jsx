import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AddToCalendar from "../components/AddToCalendar.jsx";
import BmiCalculator from "../components/BmiCalculator.jsx";
import "./Home.css";

function Home() {
  const [meal, setMeal] = useState(null);

  function loadRandomMeal() {
    fetch("https://www.themealdb.com/api/json/v1/1/random.php")
      .then((response) => response.json())
      .then((data) => setMeal(data.meals[0]));
  }

  useEffect(() => {
    loadRandomMeal();
  }, []);

  const shoppingCount = JSON.parse(
    localStorage.getItem("shoppingList") || "[]",
  ).length;

  return (
    <div className="home">
      <h1>
        Welcome to the{" "}
        <span style={{ fontFamily: "Ga Maamli", margin: "0 0.3em" }}>
          Meal Tracker
        </span>{" "}
        App!
      </h1>
      <p>Plan your meals, shop smarter and eat healthier, all in one place.</p>

      <div className="home-tiles">
        <Link to="/recipes" className="home-tile">
          <h2>🍲 Recipes</h2>
          <p>Browse dishes by category</p>
        </Link>
        <Link to="/shopping-list" className="home-tile">
          <h2>🛒 Shopping List</h2>
          <p>{shoppingCount} items to buy</p>
        </Link>
        <Link to="/calendar" className="home-tile">
          <h2>📅 Calendar</h2>
          <p>Plan what you will cook</p>
        </Link>
      </div>

      <div className="home-columns">
        <div className="home-column">
          <h2>Dish of the moment</h2>
          {meal && (
            <div className="random-meal">
              <Link to={`/recipes/${meal.idMeal}`}>
                <img src={meal.strMealThumb} alt={meal.strMeal} />
                <h2>{meal.strMeal}</h2>
              </Link>
              <p>
                {meal.strCategory} | {meal.strArea}
              </p>
              <AddToCalendar meal={meal} />
              <button className="random-button" onClick={loadRandomMeal}>
                🎲 Draw another
              </button>
            </div>
          )}
        </div>

        <div className="home-column">
          <BmiCalculator />
        </div>
      </div>
    </div>
  );
}

export default Home;
