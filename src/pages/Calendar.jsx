import { useEffect, useState } from "react";
import MealForm from "../components/MealForm.jsx";
import CalendarDay from "../components/CalendarDay.jsx";
import "./Calendar.css";

const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

// turns year, month (0-11) and day into text like "2026-12-05"
function makeDateKey(year, month, day) {
  const mm = String(month + 1).padStart(2, "0");
  const dd = String(day).padStart(2, "0");
  return `${year}-${mm}-${dd}`;
}

function Calendar() {
  const today = new Date();
  const todayKey = makeDateKey(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  );

  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [meals, setMeals] = useState(
    JSON.parse(localStorage.getItem("calendar") || "[]"),
  );

  useEffect(() => {
    localStorage.setItem("calendar", JSON.stringify(meals));
  }, [meals]);

  function addMeal(date, name) {
    setMeals([
      ...meals,
      { id: Date.now(), date: date, name: name, image: "", mealId: null },
    ]);

    setYear(Number(date.slice(0, 4)));
    setMonth(Number(date.slice(5, 7)) - 1);
  }

  function deleteMeal(id) {
    setMeals(meals.filter((meal) => meal.id !== id));
  }

  function previousMonth() {
    if (month === 0) {
      setMonth(11);
      setYear(year - 1);
    } else {
      setMonth(month - 1);
    }
  }

  function nextMonth() {
    if (month === 11) {
      setMonth(0);
      setYear(year + 1);
    } else {
      setMonth(month + 1);
    }
  }

  // build the list of cells: empty ones first, then days 1, 2, 3...
  const firstDayOfMonth = new Date(year, month, 1).getDay(); // 0 = Sunday
  const emptyCells = (firstDayOfMonth + 6) % 7; // shift so the week starts on Monday
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells = [];
  for (let i = 0; i < emptyCells; i++) {
    cells.push(null);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    cells.push(day);
  }

  const monthName = new Date(year, month).toLocaleString("en-US", {
    month: "long",
  });

  return (
    <div className="calendar-page">
      <h1>Meal Calendar</h1>

      <MealForm defaultDate={todayKey} onAdd={addMeal} />

      <div className="calendar-header">
        <button onClick={previousMonth}>◀</button>
        <h2>
          {monthName} {year}
        </h2>
        <button onClick={nextMonth}>▶</button>
      </div>

      <div className="calendar-grid">
        {weekDays.map((name) => (
          <div key={name} className="weekday">
            {name}
          </div>
        ))}

        {cells.map((day, index) => {
          const dateKey = day === null ? "" : makeDateKey(year, month, day);

          return (
            <CalendarDay
              key={index}
              day={day}
              meals={meals.filter((meal) => meal.date === dateKey)}
              isToday={dateKey === todayKey}
              onDelete={deleteMeal}
            />
          );
        })}
      </div>
    </div>
  );
}

export default Calendar;
