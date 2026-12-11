import { useState } from "react";

function AddToCalendar({ meal }) {
  // today's date as "2026-12-11"
  const [date, setDate] = useState(new Date().toLocaleDateString("en-CA"));
  const [added, setAdded] = useState(false);

  function handleAdd() {
    const saved = JSON.parse(localStorage.getItem("calendar") || "[]");

    saved.push({
      id: Date.now(),
      date: date,
      name: meal.strMeal,
      image: meal.strMealThumb,
      mealId: meal.idMeal,
    });

    localStorage.setItem("calendar", JSON.stringify(saved));
    setAdded(true);
  }

  return (
    <div className="add-to-calendar">
      <input
        type="date"
        value={date}
        onChange={(e) => {
          setDate(e.target.value);
          setAdded(false);
        }}
      />
      <button onClick={handleAdd}>
        {added ? "Added ✓" : "Add to calendar"}
      </button>
    </div>
  );
}

export default AddToCalendar;
