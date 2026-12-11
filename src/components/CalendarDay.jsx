import { Link } from "react-router-dom";

function CalendarDay({ day, meals, isToday, onDelete }) {
  if (day === null) {
    return <div className="day empty"></div>;
  }

  return (
    <div className={isToday ? "day today" : "day"}>
      <span className="day-number">{day}</span>
      {meals.map((meal) => (
        <div key={meal.id} className="calendar-meal">
          {meal.image && <img src={meal.image} alt={meal.name} />}
          <div className="calendar-meal-row">
            {meal.mealId ? (
              <Link to={`/recipes/${meal.mealId}`}>{meal.name}</Link>
            ) : (
              <span>{meal.name}</span>
            )}
            <button onClick={() => onDelete(meal.id)}>✕</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default CalendarDay;
